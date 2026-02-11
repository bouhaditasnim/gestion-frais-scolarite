import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { User } from '../../../models/auth.model';
import { Auth } from '../../../core/services/auth';


interface MenuItem {
  label: string;
  icon: string;
  route: string;
  roles: ('ADMIN' | 'ETUDIANT')[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class Sidebar implements OnInit {
  currentUser: User | null = null;
  menuItems: MenuItem[] = [];

  // Menu items pour l'admin
  private adminMenuItems: MenuItem[] = [
    {
      label: 'Tableau de bord',
      icon: 'fa-chart-line',
      route: '/admin/dashboard',
      roles: ['ADMIN']
    },
    {
      label: 'Étudiants',
      icon: 'fa-users',
      route: '/admin/etudiants',
      roles: ['ADMIN']
    },
    {
      label: 'Paiements',
      icon: 'fa-money-bill-wave',
      route: '/admin/paiements',
      roles: ['ADMIN']
    },
    {
      label: 'Frais de scolarité',
      icon: 'fa-file-invoice-dollar',
      route: '/admin/frais',
      roles: ['ADMIN']
    },
    {
      label: 'Statistiques',
      icon: 'fa-chart-pie',
      route: '/admin/statistiques',
      roles: ['ADMIN']
    }
  ];

  // Menu items pour l'étudiant
  private etudiantMenuItems: MenuItem[] = [
    {
      label: 'Ma situation',
      icon: 'fa-wallet',
      route: '/etudiant/dashboard',
      roles: ['ETUDIANT']
    }
  ];

  constructor(
    private authService: Auth,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authService.curentUser$.subscribe(user => {
      this.currentUser = user;
      this.loadMenuItems();
    });
  }

  /**
   * Charge les éléments du menu selon le rôle
   */
  private loadMenuItems(): void {
    if (!this.currentUser) {
      this.menuItems = [];
      return;
    }

    if (this.currentUser.role === 'ADMIN') {
      this.menuItems = this.adminMenuItems;
    } else if (this.currentUser.role === 'ETUDIANT') {
      this.menuItems = this.etudiantMenuItems;
    }
  }

  /**
   * Déconnexion
   */
  logout(): void {
    if (confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
      this.authService.logout();
    }
  }

  /**
   * Vérifie si un lien est actif
   */
  isActive(route: string): boolean {
    return this.router.url === route;
  }
}
