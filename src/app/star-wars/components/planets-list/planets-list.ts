import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ExtractIdPipe } from '../../pipes/extract-id-pipe';
import { Planet } from '../../types';

@Component({
  selector: 'app-planets-list',
  standalone: true,
  imports: [RouterLink, ExtractIdPipe],
  templateUrl: './planets-list.html',
  styleUrl: './planets-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlanetsList {
  // รับค่าเป็นอาเรย์ของ Planet เหมือนที่ Films รับ Film[]
  readonly data = input.required<readonly Planet[]>();
}
