import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, tap } from 'rxjs/operators';
import { User, UserProfile } from '../models';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private userSubject = new BehaviorSubject<User | null>(null);
  user$ = this.userSubject.asObservable();

  constructor(private authService: AuthService) {
    this.authService.currentUser$.subscribe(user => {
      this.userSubject.next(user);
    });
  }

  getUser(): User | null {
    return this.userSubject.getValue();
  }

  updateProfile(profile: Partial<UserProfile>): Observable<User> {
    const currentUser = this.getUser();
    
    if (!currentUser) {
      throw new Error('Utilisateur non connecté');
    }

    const updatedUser: User = {
      ...currentUser,
      ...profile,
      updatedAt: new Date()
    };

    return of(updatedUser).pipe(
      delay(500),
      tap(user => {
        this.authService.updateCurrentUser(user);
        this.userSubject.next(user);
      })
    );
  }

  updateWeight(weight: number): Observable<User> {
    return this.updateProfile({ weight });
  }

  updateGoal(goal: User['goal']): Observable<User> {
    return this.updateProfile({ goal });
  }

  updateActivityLevel(activityLevel: User['activityLevel']): Observable<User> {
    return this.updateProfile({ activityLevel });
  }

  upgradeToPremium(): Observable<User> {
    const currentUser = this.getUser();
    
    if (!currentUser) {
      throw new Error('Utilisateur non connecté');
    }

    const updatedUser: User = {
      ...currentUser,
      isPremium: true,
      updatedAt: new Date()
    };

    return of(updatedUser).pipe(
      delay(1000),
      tap(user => {
        this.authService.updateCurrentUser(user);
        this.userSubject.next(user);
      })
    );
  }

  isPremium(): boolean {
    const user = this.getUser();
    return user?.isPremium ?? false;
  }
}
