using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using NorthwindApi.Data;
using NorthwindApi.Models;

namespace NorthwindApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProductsController : ControllerBase
{
    private readonly NorthwindContext _context;

    public ProductsController(NorthwindContext context)
    {
        _context = context;
    }

    // GET: api/products
    [HttpGet]
    // 修正: 使用匿名型別投影，避免引入 ProductDto 類別，同時排除大數據欄位
    public async Task<IActionResult> GetProducts()
    {
        // 使用 .Select() 進行投影 (Projection) 到匿名型別。
        // 這樣可以避免拉取 Category.Picture 等不需要的大型數據，並避免定義額外的 DTO 類別。
        var products = await _context.Products
            // 此處不再需要 .Include()
            .Select(p => new
            {
                p.ProductID,
                p.ProductName,
                p.SupplierID,
                p.CategoryID,
                p.QuantityPerUnit,
                p.UnitPrice,
                p.UnitsInStock,
                p.UnitsOnOrder,
                p.ReorderLevel,
                // Northwind 的 Discontinued 是 "0" 或 "1"，轉換為 bool
                IsDiscontinued = p.Discontinued == "1",

                // 獲取關聯名稱並扁平化
                CategoryName = p.Category!.CategoryName,
                SupplierCompanyName = p.Supplier!.CompanyName
            })
            .ToListAsync();

        return Ok(products);
    }

    // GET: api/products/5
    // 單個產品查詢仍返回完整的 Product 實體
    [HttpGet("{id}")]
    public async Task<ActionResult<Product>> GetProduct(int id)
    {
        var product = await _context.Products
            .Include(p => p.Category)
            .Include(p => p.Supplier)
            .FirstOrDefaultAsync(p => p.ProductID == id);

        if (product == null)
        {
            return NotFound();
        }

        return product;
    }

    // POST: api/products
    [HttpPost]
    public async Task<ActionResult<Product>> CreateProduct(Product product)
    {
        _context.Products.Add(product);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetProduct), new { id = product.ProductID }, product);
    }

    // PUT: api/products/5
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateProduct(int id, Product product)
    {
        if (id != product.ProductID)
        {
            return BadRequest();
        }

        _context.Entry(product).State = EntityState.Modified;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!ProductExists(id))
            {
                return NotFound();
            }
            throw;
        }

        return NoContent();
    }

    // DELETE: api/products/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteProduct(int id)
    {
        var product = await _context.Products.FindAsync(id);
        if (product == null)
        {
            return NotFound();
        }

        _context.Products.Remove(product);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    private bool ProductExists(int id)
    {
        return _context.Products.Any(e => e.ProductID == id);
    }
}
