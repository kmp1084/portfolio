import { Component } from '@angular/core';
import { experience } from '../../content/experience';
import { formatPeriod } from '../../content/period';
import { Tags } from '../tags/tags';

@Component({
  selector: 'app-experience',
  imports: [Tags],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class ExperienceSection {
  protected readonly jobs = experience;
  protected readonly formatPeriod = formatPeriod;
}