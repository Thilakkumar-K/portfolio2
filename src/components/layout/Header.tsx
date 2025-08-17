'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Download, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#skills', label: 'Skills' },
  { href: '/interview-prep', label: 'AI Interview Prep', icon: Bot },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const headerClasses = cn(
    'fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out',
    isHomePage && !scrolled
      ? 'bg-transparent'
      : 'bg-background/80 backdrop-blur-sm border-b border-border/50',
  );

  const NavLink = ({
    href,
    label,
    icon: Icon,
    isMobile = false,
  }: {
    href: string;
    label:string;
    icon?: React.ElementType;
    isMobile?: boolean;
  }) => (
    <Link
      href={href}
      onClick={() => isMobile && setIsMobileMenuOpen(false)}
      className={cn(
        'transition-colors hover:text-accent',
        'flex items-center gap-2',
        isMobile ? 'text-2xl p-4' : 'text-sm font-medium',
        pathname === href ? 'text-accent' : 'text-foreground/80'
      )}
    >
      {Icon && <Icon className="h-4 w-4" />}
      {label}
    </Link>
  );

  return (
    <header className={headerClasses}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-xl font-bold font-headline transition-transform hover:scale-105">
            Thilak's Canvas
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => <NavLink key={item.href} {...item} />)}
            <Button asChild variant="outline" size="sm">
              <a href="/resume.pdf" download>
                <Download className="mr-2 h-4 w-4" />
                Resume
              </a>
            </Button>
          </nav>

          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full bg-background/95 backdrop-blur-xl">
                 <div className="flex flex-col h-full">
                    <div className="flex justify-between items-center p-4 border-b">
                         <Link href="/" className="text-xl font-bold font-headline">
                           Thilak's Canvas
                         </Link>
                         <SheetClose asChild>
                           <Button variant="ghost" size="icon">
                             <X className="h-6 w-6" />
                             <span className="sr-only">Close menu</span>
                           </Button>
                         </SheetClose>
                    </div>
                    <nav className="flex-grow flex flex-col items-center justify-center gap-y-8">
                      {navItems.map((item) => (
                        <NavLink key={item.href} {...item} isMobile />
                      ))}
                      <Button asChild variant="outline" size="lg" className="text-2xl p-8 mt-8">
                        <a href="/resume.pdf" download>
                          <Download className="mr-4 h-6 w-6" />
                          Resume
                        </a>
                      </Button>
                    </nav>
                 </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
