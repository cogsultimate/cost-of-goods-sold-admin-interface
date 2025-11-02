# Costing Engine Platform: Accurate Cost Management

## The Core Idea: Costing as an API

Welcome to the **Costing Engine Platform**. Our goal is to provide **precise, auditable cost calculation** for your products.

The website you see is a **Proof-of-Concept (PoC)** demonstration. The main product is the underlying **Costing API**, designed to integrate directly into your existing accounting, ERP, or business systems. We built the API first because the most value comes from integrating the true cost data where you need it most.

<img src="/main.svg" style="width: 180px; height: 260px; margin: auto;" data-clickable="true">

<center><small>Click on image to enlarge</small></center>

## How Costing Works

### Products

* **Base Products:** These are your raw materials (e.g., flour, steel, services). They have a **direct cost** (from invoices) and a **Unit of Measure**. **When entering costs for a Base Product, you specify the `purchase_quantity` to determine the accurate unit cost.**
* **Composite Products:** These are the final items you sell (or sub-assemblies). Their cost is **calculated automatically** based on their components.

### Composition and Calculation

The cost of any Composite Product is built from its **Composition**:

* **Recursion:** The engine handles complex recipes by combining Base Products and **other Composite Products** (meaning it costs sub-assemblies first).
* **Processes:** Specific costs for labor time or machine run-time are included.
* **Wear & Tear:** You can add a **Surcharge/Loss Percentage** to any component to account for waste or spoilage in the manufacturing process.

## Key Setup Areas

These menus manage the data that feeds the API:

| Menu | Purpose (What it Manages) |
| :--- | :--- |
| **Settings** | Configuration of all foundational data: **Vendors, Families, Units of Measure,** and **Fixed Values** (e.g., taxes, overheads). |
| **Volume Discounts** | **Sales Strategy:** Define **discounts applied to the final sale price** based on the volume or quantity a customer purchases. |
| **Costs** | **Internal View:** Shows the calculated Cost of Goods Sold (COGS) **before** any sales taxes or final fixed charges are applied. This is your pure production cost. |
| **Prices** | **Market View:** Shows the final selling price, which **includes all active taxes** and fixed charges applied to the cost. |