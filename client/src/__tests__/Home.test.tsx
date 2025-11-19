import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Home from "@/pages/Home";

const renderWithTheme = (component: React.ReactElement) => {
  return render(
    <ThemeProvider defaultTheme="light">
      {component}
    </ThemeProvider>
  );
};

describe("Home Page", () => {
  it("should render the main heading", () => {
    renderWithTheme(<Home />);
    const headings = screen.getAllByText(/Servitec/i);
    expect(headings.length).toBeGreaterThan(0);
  });

  it("should render hero section with main title", () => {
    renderWithTheme(<Home />);
    const heroTitle = screen.getByText(/Soluções em Eletricidade e Eletrônica/i);
    expect(heroTitle).toBeDefined();
  });

  it("should render services section", () => {
    renderWithTheme(<Home />);
    const servicesHeading = screen.getByText(/Nossos Serviços/i);
    expect(servicesHeading).toBeDefined();
  });

  it("should render about section", () => {
    renderWithTheme(<Home />);
    const aboutHeading = screen.getByText(/Sobre o Profissional/i);
    expect(aboutHeading).toBeDefined();
  });

  it("should render portfolio section", () => {
    renderWithTheme(<Home />);
    const portfolioHeadings = screen.getAllByText(/Portfólio/i);
    expect(portfolioHeadings.length).toBeGreaterThan(0);
  });

  it("should render location section", () => {
    renderWithTheme(<Home />);
    const locationHeadings = screen.getAllByText(/Localização/i);
    expect(locationHeadings.length).toBeGreaterThan(0);
  });

  it("should render contact section", () => {
    renderWithTheme(<Home />);
    const contactHeadings = screen.getAllByText(/Contato/i);
    expect(contactHeadings.length).toBeGreaterThan(0);
  });

  it("should render footer with copyright", () => {
    renderWithTheme(<Home />);
    const copyright = screen.getByText(/Todos os direitos reservados/i);
    expect(copyright).toBeDefined();
  });
});
