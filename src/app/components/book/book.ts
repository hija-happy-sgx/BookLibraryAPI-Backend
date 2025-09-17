import { Component, OnInit } from '@angular/core';
import { Book } from '../../models/book';
import { BookService } from '../../services/book';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-book',
  imports: [FormsModule, CommonModule],
  templateUrl: './book.html',
  styleUrl: './book.css'
})
export class BookComponent implements OnInit{
  books : Book[] = [];
  newBook: Book = { title: '', author: '', isbn: '' };

  constructor(private bookService: BookService){}

  ngOnInit(): void {
    this.loadBooks();
  }
 
  loadBooks(): void {
    this.bookService.getBooks().subscribe(data=>{
      this.books = data;
    })
  }

  addBook(): void {
    if (!this.newBook.title || !this.newBook.author) {
      alert("Title and Author are required!");
      return;
    }

    this.bookService.addBook(this.newBook).subscribe({
      next: (book) => {
        this.books.push(book); 
          // update list without reloading
        this.newBook = { title: '', author: '', isbn: '' }; 
        // reset form
      },
      error: (err) => console.error("Error adding book:", err)
    });
  }
}
