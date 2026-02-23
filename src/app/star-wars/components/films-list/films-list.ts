// src/app/star-wars/components/films-list/films-list.ts
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ExtractIdPipe } from '../../pipes/extract-id-pipe'; // แก้ชื่อให้ตรงกับไฟล์ extract-id-pipe.ts
import { Film } from '../../types/api'; // ตรวจสอบว่า path นี้มี interface Film อยู่จริง

@Component({
  selector: 'app-films-list',
  standalone: true,
  imports: [RouterLink, ExtractIdPipe], // ต้องใส่ ExtractIdPipe ที่นี่
  templateUrl: './films-list.html',
  styleUrl: './films-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FilmsList {
  readonly data = input.required<readonly Film[]>();
}
