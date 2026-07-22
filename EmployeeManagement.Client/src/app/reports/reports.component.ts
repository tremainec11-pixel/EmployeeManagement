import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EmployeeService } from '../services/employee.service';

import {
  DepartmentService,
  Department
} from '../services/department.service';

import {
  PositionService,
  Position
} from '../services/position.service';

import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

import * as XLSX from 'xlsx';
import * as FileSaver from 'file-saver';

import { Employee } from '../models/employee';


@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.css']
})
export class ReportsComponent implements OnInit {


  // ==========================
  // DATA FROM API
  // ==========================

  employees: Employee[] = [];

  departments: Department[] = [];

  positions: Position[] = [];



  // ==========================
  // REPORT LIST
  // ==========================

  reports = [

    {
      name: 'Employee Summary',
      category: 'Employees',
      lastGenerated: 'Today',
      status: 'Ready'
    },

    {
      name: 'Department Performance',
      category: 'Departments',
      lastGenerated: 'Yesterday',
      status: 'Ready'
    },

    {
      name: 'Attendance Report',
      category: 'Attendance',
      lastGenerated: '2 days ago',
      status: 'Ready'
    },

    {
      name: 'Payroll Report',
      category: 'Payroll',
      lastGenerated: 'Today',
      status: 'Processing'
    }

  ];



  constructor(

    private employeeService: EmployeeService,

    private departmentService: DepartmentService,

    private positionService: PositionService

  ) {}



  ngOnInit(): void {

    this.loadEmployees();

    this.loadDepartments();

    this.loadPositions();

  }



  // ==========================
  // LOAD DATA
  // ==========================


  loadEmployees(): void {

    this.employeeService.getEmployees()
      .subscribe({

        next: (data) => {

          this.employees = data;

        },

        error: (err) => {

          console.error(
            'Error loading employees:',
            err
          );

        }

      });

  }



  loadDepartments(): void {

    this.departmentService.getDepartments()
      .subscribe({

        next: (data) => {

          this.departments = data;

        },

        error: (err) => {

          console.error(
            'Error loading departments:',
            err
          );

        }

      });

  }



  loadPositions(): void {

    this.positionService.getPositions()
      .subscribe({

        next: (data) => {

          this.positions = data;

        },

        error: (err) => {

          console.error(
            'Error loading positions:',
            err
          );

        }

      });

  }





  // ==========================
  // DOWNLOAD REPORT
  // ==========================


  downloadReport(report: any): void {

    alert(
      `${report.name} downloaded successfully.`
    );

  }





  // ==========================
  // EXPORT PDF
  // ==========================


  exportPDF(): void {


    const doc = new jsPDF();



    // HEADER

    doc.setFont(
      'helvetica',
      'bold'
    );

    doc.setFontSize(20);


    doc.text(
      'Employee Management System',
      14,
      20
    );



    doc.setFont(
      'helvetica',
      'normal'
    );

    doc.setFontSize(14);


    doc.text(
      'Employee Report',
      14,
      30
    );



    const date = new Date();



    doc.setFontSize(10);


    doc.text(

      `Generated: ${date.toLocaleDateString()} ${date.toLocaleTimeString()}`,

      14,

      38

    );





    // SUMMARY


    doc.setFontSize(12);

    doc.setFont(
      'helvetica',
      'bold'
    );


    doc.text(
      'Summary',
      14,
      52
    );



    doc.setFont(
      'helvetica',
      'normal'
    );


    doc.setFontSize(11);


    doc.text(
      `Total Employees: ${this.totalEmployees}`,
      18,
      62
    );


    doc.text(
      `Departments: ${this.totalDepartments}`,
      18,
      70
    );


    doc.text(
      `Positions: ${this.totalPositions}`,
      18,
      78
    );


    doc.text(
      `Available Reports: ${this.totalReports}`,
      18,
      86
    );





    // TABLE


    autoTable(doc, {


      startY: 95,


      head: [[

        'ID',

        'Employee',

        'Email',

        'Department',

        'Position',

        'Salary'

      ]],



      body: this.employees.map(emp => [


        String(emp.id ?? ''),


        `${emp.firstName ?? ''} ${emp.lastName ?? ''}`,


        emp.email ?? '',


        emp.department ?? '',


        emp.position ?? '',


        `$${emp.salary ?? 0}`


      ]),



      theme: 'grid',



      headStyles: {

        fillColor: [
          41,
          128,
          185
        ],

        textColor: 255,

        fontStyle: 'bold'

      },



      styles: {

        fontSize: 9,

        cellPadding: 3

      }



    });






    // FOOTER


    const totalPages =
      doc.getNumberOfPages();



    for(
      let page = 1;
      page <= totalPages;
      page++
    ){


      doc.setPage(page);


      doc.setFontSize(9);



      doc.text(

        'Generated by Employee Management System',

        14,

        290

      );



      doc.text(

        `Page ${page} of ${totalPages}`,

        170,

        290

      );


    }





    doc.save(
      'Employee_Report.pdf'
    );


  }





  // ==========================
  // EXPORT EXCEL
  // ==========================


  exportExcel(): void {


    const worksheet =
      XLSX.utils.json_to_sheet(


        this.employees.map(emp => ({


          ID: emp.id,

          FirstName: emp.firstName,

          LastName: emp.lastName,

          Email: emp.email,

          Department: emp.department,

          Position: emp.position,

          Salary: emp.salary,

          HireDate: emp.hireDate


        }))


      );



    const workbook = {


      Sheets: {


        Employees: worksheet


      },


      SheetNames: [

        'Employees'

      ]


    };




    const excelBuffer =
      XLSX.write(

        workbook,

        {

          bookType: 'xlsx',

          type: 'array'

        }

      );




    const data =
      new Blob(

        [

          excelBuffer

        ],


        {


          type:

          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8'


        }


      );




    FileSaver.saveAs(

      data,

      'EmployeesReport.xlsx'

    );


  }






  // ==========================
  // STATISTICS
  // ==========================


  get totalEmployees(): number {

    return this.employees.length;

  }



  get totalDepartments(): number {

    return this.departments.length;

  }



  get totalPositions(): number {

    return this.positions.length;

  }



  get totalReports(): number {

    return this.reports.length;

  }

  get totalPayroll(): number {
  return this.employees.reduce(
    (sum, emp) => sum + emp.salary,
    0
  );
}


get averageSalary(): number {

  if(this.employees.length === 0)
    return 0;

  return this.totalPayroll / this.employees.length;

}


get highestSalary(): number {

  return Math.max(
    ...this.employees.map(
      emp => emp.salary
    )
  );

}


get lowestSalary(): number {

  return Math.min(
    ...this.employees.map(
      emp => emp.salary
    )
  );

}



}