import { AfterViewInit, Component, ElementRef, HostListener, ViewChild } from '@angular/core';

interface PageLink {
  title: string;
  status: string;
}

interface CommentItem {
  author: string;
  body: string;
  time: string;
}

interface Section {
  heading: string;
  body: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements AfterViewInit {
  @ViewChild('commentSidebar')
  private readonly commentSidebar?: ElementRef<HTMLElement>;

  sidebarVisibleHeight = 360;

  readonly pages: PageLink[] = Array.from({ length: 34 }, (_, index) => ({
    title: `Page ${String(index + 1).padStart(2, '0')}`,
    status: index % 5 === 0 ? 'Needs review' : index % 3 === 0 ? 'Draft' : 'Published'
  }));

  readonly sections: Section[] = Array.from({ length: 18 }, (_, index) => ({
    heading: `Content section ${index + 1}`,
    body:
      'This area participates in the document scroll, so long-form content remains natural to read while the local column header stays aligned below the main app header.'
  }));

  readonly comments: CommentItem[] = Array.from({ length: 28 }, (_, index) => ({
    author: ['Mira', 'Jonas', 'Lea', 'Tamas'][index % 4],
    body:
      index % 4 === 0
        ? 'Can we keep this anchored while checking the lower content?'
        : 'Reviewed the latest section and left a note for the next pass.',
    time: `${index + 2}m ago`
  }));

  ngAfterViewInit(): void {
    queueMicrotask(() => this.updateSidebarHeight());
  }

  @HostListener('window:resize')
  @HostListener('window:scroll')
  updateSidebarHeight(): void {
    const sidebar = this.commentSidebar?.nativeElement;

    if (!sidebar) {
      return;
    }

    const styles = getComputedStyle(document.documentElement);
    const topHeaderHeight = parseFloat(styles.getPropertyValue('--top-header-height')) || 0;
    const bottomHeaderHeight = parseFloat(styles.getPropertyValue('--bottom-header-height')) || 0;
    const stickyTop = topHeaderHeight + bottomHeaderHeight + 24;
    const visibleTop = Math.max(stickyTop, sidebar.getBoundingClientRect().top);

    this.sidebarVisibleHeight = Math.max(260, window.innerHeight - visibleTop - 24);
  }
}
