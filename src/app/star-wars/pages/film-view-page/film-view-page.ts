import { Location } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { FilmView } from '../../components/film-view/film-view'; // <-- 1. ต้อง Import ตัวนี้
import { filmResource } from '../../helpers'; // เช็ค Path ของ helpers ให้ดีนะครับ
import { ModuleActivatedRoute } from '../../tokens';

@Component({
  selector: 'app-film-view-page',
  standalone: true,
  imports: [FilmView], // <-- 2. ต้องใส่ชื่อ FilmView ในนี้ เส้นแดงที่ <app-film-view> ถึงจะหาย
  templateUrl: './film-view-page.html',
  styleUrl: './film-view-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FilmViewPage {
  // 3. ต้องประกาศ id เพื่อรับค่าจาก URL
  readonly id = input.required<string>();

  // 4. ประกาศ moduleRoute เพื่อส่งให้ตัวลูก
  protected readonly moduleRoute = inject(ModuleActivatedRoute);

  // 5. ประกาศ resource เพื่อดึงข้อมูลหนัง
  protected readonly resource = filmResource(this.id).asReadonly();

  private readonly location = inject(Location);

  // 6. ฟังก์ชันปุ่ม Back
  protected goBack(): void {
    this.location.back();
  }
}
