## Overview

This Angular application is developed for the Infosys UI engineer round. It features a pixel-perfect sidebar navigation, dynamic filter/search bar, and an access controls table that follows the given design specifications[attached_image:1].

---

## Features

- *Sidebar Navigation:* Vertical blue sidebar with icons and highlighted active section.
- *Search/Filter Panel:* 
  - Input field for Role (with search icon)
  - Dropdown for Access Control Type
  - Multi-select chips for Case Category and Case Sub-category
  - Clear and Search buttons for user actions
- *Access Controls Table:* 
  - Table appears after clicking Search, showing filtered data
  - Columns: Case Category, Case Sub-category, Field Name, Access Type, Masking Preview, and Actions
  - Responsive, clean Material design

---

## Tech Stack

- Angular 17+
- Angular Material UI
- TypeScript & SCSS

---

## Installation

1. *Clone the repository:*git clone 
cd role-access-control
2. *Install dependencies:*npm install
3. *Run the development server:*ng serve- Open [http://localhost:4200](http://localhost:4200) in your browser

---

## Usage

- Use the sidebar icons to navigate sections (if routing is implemented).
- Use the search bar to filter data:
- Click Search to display the table.
- Click Clear to reset all filters and hide the table.

---

## Main Files & Folders

- src/app/maintain/ – Main component logic and table UI
- src/app/sidebar/ – Sidebar navigation component
- styles.css – Layout and sidebar styles
- assets/ – Icons, images, test SVGs

---

## Required Angular Modules

Ensure these imports are in your app.module.ts:import { MatSidenavModule } from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { ReactiveFormsModule } from '@angular/forms';
---

## Customization

- Update icons in the sidebar (see sidebar.component.html) using Material or SVG icons.
- Change test data or columns in maintain.component.ts.
- Modify colors/padding in styles.css to fit assessment design.

---

## Submission Instructions

- Put all code, assets, and this README in the final submission folder (output/ as required).
- Submit only through the WECP portal. No README = No evaluation.

---

## Author

- Sabari Nath B
- Submission 15: November 2025