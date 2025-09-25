import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Book } from '../models/book';

@Injectable({
  providedIn: 'root'
})
export class BookService {
  book : Book[] = [];
  private apiUrl = 'https://tasktrackerapi20250925151528-brgvfkdcbwb5fuev.canadacentral-01.azurewebsites.net/';

  constructor(private http: HttpClient) {}

  getBooks(): Observable<Book[]> {
    return this.http.get<Book[]>(this.apiUrl);
  }

  getBook(id:number): Observable<Book>{
    return this.http.get<Book>(`${this.apiUrl}/${id}`);
  }

  addBook(book: Book): Observable<Book> {
    return this.http.post<Book>(this.apiUrl, book);
  }
  updateBook(id:number, book: Book): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`,book);
  }

  // deleteBook(id:number): Observable<Book>
}
