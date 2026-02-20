import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { FastingSession } from '../models';

const STORAGE_KEY = 'mlice_fasting_sessions';

@Injectable({
  providedIn: 'root'
})
export class FastingService {
  private sessionsSubject = new BehaviorSubject<FastingSession[]>([]);
  private activeSessionSubject = new BehaviorSubject<FastingSession | null>(null);

  sessions$ = this.sessionsSubject.asObservable();
  activeSession$ = this.activeSessionSubject.asObservable();

  readonly fastingTypes = [
    { id: '16:8', label: '16:8', fastingHours: 16, eatingHours: 8 },
    { id: '18:6', label: '18:6', fastingHours: 18, eatingHours: 6 },
    { id: '20:4', label: '20:4', fastingHours: 20, eatingHours: 4 },
    { id: 'custom', label: 'Personnalisé', fastingHours: 0, eatingHours: 0 }
  ];

  constructor() {
    this.loadSessions();
  }

  private loadSessions(): void {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const sessions = JSON.parse(stored) as FastingSession[];
        const restored = sessions.map(s => ({
          ...s,
          startTime: new Date(s.startTime),
          endTime: s.endTime ? new Date(s.endTime) : undefined
        }));
        this.sessionsSubject.next(restored);
        
        // Find active session
        const active = restored.find(s => s.status === 'active');
        if (active) {
          this.activeSessionSubject.next(active);
        }
      } catch {
        this.sessionsSubject.next([]);
      }
    }
  }

  private saveSessions(sessions: FastingSession[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
    this.sessionsSubject.next(sessions);
  }

  startFasting(type: FastingSession['type'], customHours?: number): Observable<FastingSession> {
    // End any active session first
    const activeSession = this.activeSessionSubject.getValue();
    if (activeSession) {
      this.stopFasting();
    }

    const targetDuration = type === 'custom' 
      ? (customHours || 16) 
      : parseInt(type.split(':')[0]);

    const session: FastingSession = {
      id: this.generateId(),
      startTime: new Date(),
      targetDuration,
      status: 'active',
      type
    };

    const sessions = [...this.sessionsSubject.getValue(), session];
    this.saveSessions(sessions);
    this.activeSessionSubject.next(session);

    return of(session).pipe(delay(200));
  }

  stopFasting(): Observable<FastingSession | null> {
    const activeSession = this.activeSessionSubject.getValue();
    
    if (!activeSession) {
      return of(null);
    }

    const endTime = new Date();
    const actualDuration = Math.round(
      (endTime.getTime() - activeSession.startTime.getTime()) / (1000 * 60)
    );

    const completedSession: FastingSession = {
      ...activeSession,
      endTime,
      actualDuration,
      status: actualDuration >= activeSession.targetDuration * 60 ? 'completed' : 'cancelled'
    };

    const sessions = this.sessionsSubject.getValue().map(s => 
      s.id === activeSession.id ? completedSession : s
    );
    
    this.saveSessions(sessions);
    this.activeSessionSubject.next(null);

    return of(completedSession).pipe(delay(200));
  }

  getActiveSession(): FastingSession | null {
    return this.activeSessionSubject.getValue();
  }

  isActive(): boolean {
    return this.activeSessionSubject.getValue() !== null;
  }

  getElapsedTime(): number {
    const active = this.activeSessionSubject.getValue();
    if (!active) return 0;
    
    return Math.floor(
      (new Date().getTime() - active.startTime.getTime()) / 1000
    );
  }

  getRemainingTime(): number {
    const active = this.activeSessionSubject.getValue();
    if (!active) return 0;
    
    const targetSeconds = active.targetDuration * 60 * 60;
    const elapsed = this.getElapsedTime();
    return Math.max(0, targetSeconds - elapsed);
  }

  getProgress(): number {
    const active = this.activeSessionSubject.getValue();
    if (!active) return 0;
    
    const targetSeconds = active.targetDuration * 60 * 60;
    const elapsed = this.getElapsedTime();
    return Math.min(100, (elapsed / targetSeconds) * 100);
  }

  getCompletedSessions(): Observable<FastingSession[]> {
    return of(
      this.sessionsSubject.getValue().filter(s => s.status === 'completed')
    ).pipe(delay(200));
  }

  getSessionHistory(): Observable<FastingSession[]> {
    return of(
      this.sessionsSubject.getValue()
        .filter(s => s.status !== 'active')
        .sort((a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime())
    ).pipe(delay(200));
  }

  private generateId(): string {
    return 'fast_' + Math.random().toString(36).substring(2, 9) + Date.now().toString(36);
  }
}
