import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import {
  Position,
  PositionService
} from '../services/position.service';


@Component({
  selector: 'app-positions',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './positions.component.html',
  styleUrl: './positions.component.css'
})
export class PositionsComponent implements OnInit {


  positions: Position[] = [];


  totalPositions = 0;
  averageSalary = 0;
  highestSalary = 0;
  lowestSalary = 0;


  showDeleteModal = false;
  positionToDelete: number | null = null;



  constructor(
    private router: Router,
    private positionService: PositionService
  ) {}



  ngOnInit(): void {

    this.loadPositions();

  }



  loadPositions(): void {


    this.positionService.getPositions().subscribe({


      next: (data: Position[]) => {


        this.positions = data;


        this.totalPositions = data.length;



        if (data.length > 0) {


          const salaries = data.map(
            p => Number(p.salary)
          );


          const total = salaries.reduce(
            (sum, salary) => sum + salary,
            0
          );



          this.averageSalary = total / salaries.length;

          this.highestSalary = Math.max(...salaries);

          this.lowestSalary = Math.min(...salaries);



        } else {


          this.averageSalary = 0;

          this.highestSalary = 0;

          this.lowestSalary = 0;


        }



      },


      error: (err) => {


        console.error(
          'Error loading positions',
          err
        );


      }



    });



  }




  addPosition(): void {


    this.router.navigate([
      '/positions/add'
    ]);


  }




  editPosition(id: number): void {


    this.router.navigate([
      '/positions/edit',
      id
    ]);


  }





  // Delete directo usando confirm del navegador
  deletePosition(id: number): void {


    if (!confirm('Are you sure you want to delete this position?')) {

      return;

    }



    this.positionService.deletePosition(id)
      .subscribe({


        next: () => {


          console.log(
            'DELETE SUCCESS'
          );


          this.loadPositions();



        },


        error: (err) => {


          console.error(
            'Delete failed',
            err
          );


        }



      });



  }





  // Abre modal de confirmación
  openDeleteModal(id: number): void {


    console.log(
      'Opening delete modal for:',
      id
    );



    this.positionToDelete = id;



    this.showDeleteModal = true;



    console.log(
      'showDeleteModal:',
      this.showDeleteModal
    );



  }






  // Cancela eliminación
  cancelDelete(): void {


    console.log(
      'Delete cancelled'
    );



    this.showDeleteModal = false;



    this.positionToDelete = null;



  }







  // Confirma eliminación desde modal
  confirmDelete(): void {

    alert('confirmDelete() ejecutado');

    console.log(
      'Confirm delete clicked:',
      this.positionToDelete
    );



    if (this.positionToDelete == null) {


      console.error(
        'No position selected'
      );


      return;


    }






    this.positionService
      .deletePosition(this.positionToDelete)
      .subscribe({



        next: () => {



          console.log(
            'DELETE SUCCESS'
          );



          this.loadPositions();



          this.showDeleteModal = false;



          this.positionToDelete = null;



        },




        error: (err) => {



          console.error(
            'DELETE ERROR:',
            err
          );



        }



      });



  }




}