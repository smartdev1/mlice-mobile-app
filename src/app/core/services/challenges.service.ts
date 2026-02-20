import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { delay, tap } from 'rxjs/operators';
import { Challenge, UserChallenge, ChallengeStatus } from '../models';
import { MOCK_CHALLENGES } from '../../mock-data';

const STORAGE_KEY = 'mlice_user_challenges';

@Injectable({
  providedIn: 'root'
})
export class ChallengesService {
  private challengesSubject = new BehaviorSubject<Challenge[]>(MOCK_CHALLENGES);
  private userChallengesSubject = new BehaviorSubject<UserChallenge[]>([]);

  challenges$ = this.challengesSubject.asObservable();
  userChallenges$ = this.userChallengesSubject.asObservable();

  constructor() {
    this.loadUserChallenges();
  }

  private loadUserChallenges(): void {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const challenges = JSON.parse(stored) as UserChallenge[];
        // Restore challenge references
        const restored = challenges.map(uc => ({
          ...uc,
          challenge: MOCK_CHALLENGES.find(c => c.id === uc.challengeId)!,
          startDate: new Date(uc.startDate),
          endDate: new Date(uc.endDate)
        }));
        this.userChallengesSubject.next(restored);
      } catch {
        this.userChallengesSubject.next([]);
      }
    }
  }

  private saveUserChallenges(challenges: UserChallenge[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(challenges));
    this.userChallengesSubject.next(challenges);
  }

  getChallenges(): Observable<Challenge[]> {
    return of(this.challengesSubject.getValue()).pipe(delay(300));
  }

  getChallenge(id: string): Observable<Challenge | undefined> {
    return of(this.challengesSubject.getValue().find(c => c.id === id)).pipe(delay(200));
  }

  getFreeChallenges(): Observable<Challenge[]> {
    return of(this.challengesSubject.getValue().filter(c => !c.isPremium)).pipe(delay(200));
  }

  getPremiumChallenges(): Observable<Challenge[]> {
    return of(this.challengesSubject.getValue().filter(c => c.isPremium)).pipe(delay(200));
  }

  getChallengesByCategory(category: Challenge['category']): Observable<Challenge[]> {
    return of(this.challengesSubject.getValue().filter(c => c.category === category)).pipe(delay(200));
  }

  getUserChallenges(): Observable<UserChallenge[]> {
    return of(this.userChallengesSubject.getValue()).pipe(delay(200));
  }

  getActiveChallenges(): Observable<UserChallenge[]> {
    return of(
      this.userChallengesSubject.getValue().filter(uc => uc.status === 'in_progress')
    ).pipe(delay(200));
  }

  startChallenge(challengeId: string): Observable<UserChallenge> {
    const challenge = MOCK_CHALLENGES.find(c => c.id === challengeId);
    
    if (!challenge) {
      return throwError(() => new Error('Challenge non trouvé'));
    }

    // Check if already started
    const existing = this.userChallengesSubject.getValue()
      .find(uc => uc.challengeId === challengeId && uc.status === 'in_progress');
    
    if (existing) {
      return throwError(() => new Error('Ce challenge est déjà en cours'));
    }

    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + challenge.duration);

    const userChallenge: UserChallenge = {
      id: this.generateId(),
      challengeId,
      challenge,
      status: 'in_progress',
      startDate,
      endDate,
      progress: 0,
      currentDay: 1,
      completedTasks: []
    };

    const challenges = [...this.userChallengesSubject.getValue(), userChallenge];
    this.saveUserChallenges(challenges);

    return of(userChallenge).pipe(delay(500));
  }

  stopChallenge(userChallengeId: string): Observable<UserChallenge> {
    const challenges = this.userChallengesSubject.getValue();
    const index = challenges.findIndex(uc => uc.id === userChallengeId);
    
    if (index === -1) {
      return throwError(() => new Error('Challenge non trouvé'));
    }

    const updatedChallenge: UserChallenge = {
      ...challenges[index],
      status: 'failed'
    };

    challenges[index] = updatedChallenge;
    this.saveUserChallenges(challenges);

    return of(updatedChallenge).pipe(delay(300));
  }

  completeDay(userChallengeId: string): Observable<UserChallenge> {
    const challenges = this.userChallengesSubject.getValue();
    const index = challenges.findIndex(uc => uc.id === userChallengeId);
    
    if (index === -1) {
      return throwError(() => new Error('Challenge non trouvé'));
    }

    const challenge = challenges[index];
    const newCurrentDay = challenge.currentDay + 1;
    const progress = Math.round((newCurrentDay / challenge.challenge.duration) * 100);
    
    let status: ChallengeStatus = 'in_progress';
    if (newCurrentDay > challenge.challenge.duration) {
      status = 'completed';
    }

    const updatedChallenge: UserChallenge = {
      ...challenge,
      currentDay: Math.min(newCurrentDay, challenge.challenge.duration),
      progress: Math.min(progress, 100),
      status
    };

    challenges[index] = updatedChallenge;
    this.saveUserChallenges(challenges);

    return of(updatedChallenge).pipe(delay(300));
  }

  isStarted(challengeId: string): boolean {
    return this.userChallengesSubject.getValue()
      .some(uc => uc.challengeId === challengeId && uc.status === 'in_progress');
  }

  private generateId(): string {
    return 'uc_' + Math.random().toString(36).substring(2, 9) + Date.now().toString(36);
  }
}
