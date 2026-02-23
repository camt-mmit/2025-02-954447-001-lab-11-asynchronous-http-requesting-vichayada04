import { Location } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { PlanetView } from '../../components/planet-view/planet-view';
import { planetResource } from '../../helpers';
import { ModuleActivatedRoute } from '../../tokens';

@Component({
  selector: 'app-planet-view-page',
  standalone: true,
  imports: [PlanetView],
  templateUrl: './planet-view-page.html',
  styleUrl: './planet-view-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlanetViewPage {
  // รับ id จาก URL
  readonly id = input.required<string>();

  protected readonly moduleRoute = inject(ModuleActivatedRoute);

  // เรียกใช้ helper เพื่อดึงข้อมูลดวงดาวตาม id
  protected readonly resource = planetResource(this.id).asReadonly();

  private readonly location = inject(Location);

  protected goBack(): void {
    this.location.back();
  }
}
