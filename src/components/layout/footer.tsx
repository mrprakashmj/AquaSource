import { Droplets, Facebook, Instagram, Twitter } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Droplets className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold font-headline">AquaSource</span>
            </Link>
            <p className="text-muted-foreground text-sm">
              The pinnacle of hydration, delivered.
            </p>
          </div>
          <div>
            <h4 className="font-headline font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/products" className="text-muted-foreground hover:text-primary">All Waters</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Subscriptions</Link></li>
              <li><Link href="/quiz" className="text-muted-foreground hover:text-primary">Water Finder Quiz</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-headline font-semibold mb-4">About</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/sustainability" className="text-muted-foreground hover:text-primary">Sustainability</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Our Story</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-primary">Sources</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-headline font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="tel:+911234567890" className="text-muted-foreground hover:text-primary">+91 123 456 7890</a></li>
              <li><a href="mailto:support@aquasource.com" className="text-muted-foreground hover:text-primary">support@aquasource.com</a></li>
              <li className="flex gap-4 pt-2">
                <Link href="#" aria-label="Twitter">
                  <Twitter className="w-5 h-5 text-muted-foreground hover:text-primary" />
                </Link>
                <Link href="#" aria-label="Facebook">
                  <Facebook className="w-5 h-5 text-muted-foreground hover:text-primary" />
                </Link>
                <Link href="#" aria-label="Instagram">
                  <Instagram className="w-5 h-5 text-muted-foreground hover:text-primary" />
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} AquaSource. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="#" className="hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
