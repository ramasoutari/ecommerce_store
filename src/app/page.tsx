"use client";
import Link from "next/link";
import "./page.css";

export default function Home() {
  return (
    <div className="home-content">
      <h1 className="page-title">Welcome To Our Store</h1>

      <div className="btn-container">
        <Link href="/products">
          View Products
        </Link>
      </div>
    </div>
  );
}

