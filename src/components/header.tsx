
"use client";

import Link from "next/link";
import { Activity, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/contexts/auth-context";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/contexts/language-context";

export default function Header() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const { language, setLanguage, t } = useLanguage();

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/login");
  };

  const VNCustomIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 900 600"
      width="20"
      height="14"
      className="rounded-sm"
    >
      <rect fill="#da251d" width="900" height="600" />
      <polygon
        fill="#ff0"
        points="450,150 511,350 309,229 591,229 389,350"
      />
    </svg>
  );
  
  const ENCustomIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 60 30"
      width="20"
      height="14"
      className="rounded-sm"
    >
      <clipPath id="s">
        <path d="M0,0 v30 h60 v-30 z" />
      </clipPath>
      <clipPath id="t">
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <g clipPath="url(#s)">
        <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
        <path
          d="M0,0 L60,30 M60,0 L0,30"
          stroke="#fff"
          strokeWidth="6"
        />
        <path
          d="M0,0 L60,30 M60,0 L0,30"
          clipPath="url(#t)"
          stroke="#C8102E"
          strokeWidth="4"
        />
        <path
          d="M30,0 v30 M0,15 h60"
          stroke="#fff"
          strokeWidth="10"
        />
        <path
          d="M30,0 v30 M0,15 h60"
          stroke="#C8102E"
          strokeWidth="6"
        />
      </g>
    </svg>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <Activity className="h-6 w-6 text-primary" />
          <span className="font-headline text-xl font-bold text-primary">
            Health Tracker
          </span>
        </Link>
        <nav className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <Globe className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>{t('header.language')}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuRadioGroup value={language} onValueChange={(value) => setLanguage(value as 'en' | 'vi')}>
                <DropdownMenuRadioItem value="vi" className="gap-2">
                  <VNCustomIcon /> Tiếng Việt
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="en" className="gap-2">
                  <ENCustomIcon /> English
                </DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          {!loading &&
            (user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="relative h-8 w-8 rounded-full"
                  >
                    <Avatar className="h-9 w-9">
                      <AvatarImage
                        src={user.photoURL ?? "https://placehold.co/100x100.png"}
                        alt="User Avatar"
                        data-ai-hint="user avatar"
                      />
                      <AvatarFallback>
                        {user.displayName?.charAt(0) ?? user.email?.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {user.displayName ?? "User"}
                      </p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/profile">{t('header.profile')}</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/settings">{t('header.settings')}</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    {t('header.logout')}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center gap-2">
                <Button asChild variant="ghost">
                  <Link href="/login">{t('header.login')}</Link>
                </Button>
                <Button asChild>
                  <Link href="/signup">{t('header.signup')}</Link>
                </Button>
              </div>
            ))}
        </nav>
      </div>
    </header>
  );
}
