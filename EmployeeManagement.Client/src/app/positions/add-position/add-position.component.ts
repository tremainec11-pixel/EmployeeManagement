import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  Position,
  PositionService
} from '../../services/position.service';


@Component({
  selector: 'app-add-position',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './add-position.component.html',
  styleUrl: './add-position.component.css'
})
export class AddPositionComponent implements OnInit {


  isEditMode = false;

  positionId: number | null = null;


  pageTitle = 'Add New Position';

  buttonText = 'Save Position';



  position: Position = {

  id: 0,
  title: '',
  description: '',
  salary: null as any

};



  constructor(

    private route: ActivatedRoute,

    private router: Router,

    private positionService: PositionService

  ) {}



  ngOnInit(): void {


    const id = this.route.snapshot.paramMap.get('id');


    if (id) {


      this.isEditMode = true;

      this.positionId = Number(id);

      this.pageTitle = 'Edit Position';

      this.buttonText = 'Update Position';


      this.loadPosition();


    }


  }




  loadPosition(): void {


    if (!this.positionId) {

      return;

    }



    this.positionService
      .getPosition(this.positionId)
      .subscribe({

        next: (data) => {

          this.position = data;

        },


        error: (err) => {

          console.error(
            'Error loading position',
            err
          );

        }

      });


  }





  savePosition(): void {



    if (this.isEditMode) {



      this.position.id = this.positionId!;



      this.positionService
        .updatePosition(this.position)
        .subscribe({

          next: () => {

            this.router.navigate(['/positions']);

          },


          error: (err) => {

            console.error(err);

          }

        });



    } else {



      this.positionService
        .addPosition(this.position)
        .subscribe({

          next: () => {

            this.router.navigate(['/positions']);

          },


          error: (err) => {

            console.error(err);

          }

        });



    }



  }





  cancel(): void {

    this.router.navigate(['/positions']);

  }



}