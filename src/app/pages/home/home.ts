import { Component } from '@angular/core';
import { About } from '../../components/about/about';
import { ExperienceSection } from '../../components/experience/experience';
import { Projects } from '../../components/projects/projects';
import { Education } from '../../components/education/education';
import { Contact } from '../../components/contact/contact';


@Component({
  selector: 'app-home',
  imports: [About, ExperienceSection, Projects, Education, Contact],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}
