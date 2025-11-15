import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormsModule, FormGroup } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule, MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule, MatSelect, MatOption } from '@angular/material/select';
import { MatIconModule, MatIcon } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table'; 


@Component({
  selector: 'app-maintain', // must match <app-maintain> in app.component.html
  templateUrl: './maintain.component.html',
  imports: [MatSelect, MatFormField, MatLabel, MatOption, MatIcon]
})
export class MaintainComponent {
showTable = false;
filteredData: {caseCategory: string; subCategory: string; fieldName: string; accessType: string; maskingPreview: string;}[] = [];
data: {caseCategory: string; subCategory: string; fieldName: string; accessType: string; maskingPreview: string;}[] = [
  {caseCategory:'NRI',subCategory:'address update',fieldName:'Address',accessType:'No Access',maskingPreview:'N/A'},
  {caseCategory:'NRI',subCategory:'phone update',fieldName:'Phone Number',accessType:'Masked',maskingPreview:'XXXXXX7890'},
  {caseCategory:'Resident',subCategory:'email update',fieldName:'Email ID',accessType:'Full Access',maskingPreview:'user@example.com'}
];
filterForm: FormGroup;
displayedColumns: any;
filterform: FormGroup<any> | undefined;

constructor(private fb: FormBuilder) {
  // initialize the reactive form using the injected FormBuilder
  this.filterForm = this.fb.group({
    role: [''],
    caseCategory: [''],
    subCategory: [''],
    accessType: ['']
  });
}

search(){
  this.filteredData = this.data;
  this.showTable = true;
}

clearFilter(){
  this.filterForm.reset({
    role: '',
    caseCategory: '',
    subCategory: '',
    accessType: ''
  });
  this.showTable = false;
}
}



