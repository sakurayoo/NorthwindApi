
const { createApp } = Vue;

createApp({
    data() {
        return {
            currentView: 'products',
            products: [],
            categories: [],
            customers: [],
            editingProduct: {},
            editingCategory: {},
            editingCustomer: {},
            apiBase: '/api'
        };
    },
    async mounted() {
        await this.loadData();
    },
    watch: {
        currentView() {
            this.loadData();
        }
    },
    methods: {
        async loadData() {
            if (this.currentView === 'products') {
                await this.loadProducts();
                await this.loadCategories();
            } else if (this.currentView === 'categories') {
                await this.loadCategories();
            } else if (this.currentView === 'customers') {
                await this.loadCustomers();
            }
        },

        // 產品相關方法
        async loadProducts() {
            try {
                const response = await fetch(`${this.apiBase}/products`);
                this.products = await response.json();
            } catch (error) {
                alert('載入產品失敗: ' + error.message);
            }
        },

        showProductModal(product = null) {
            this.editingProduct = product ? { ...product } : {
                productName: '',
                categoryID: null,
                unitPrice: 0,
                unitsInStock: 0,
                quantityPerUnit: '',
                discontinued: '0'
            };
            new bootstrap.Modal(document.getElementById('productModal')).show();
        },

        async saveProduct() {
            try {
                const method = this.editingProduct.productID ? 'PUT' : 'POST';
                const url = this.editingProduct.productID
                    ? `${this.apiBase}/products/${this.editingProduct.productID}`
                    : `${this.apiBase}/products`;

                const response = await fetch(url, {
                    method,
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(this.editingProduct)
                });

                if (response.ok) {
                    bootstrap.Modal.getInstance(document.getElementById('productModal')).hide();
                    await this.loadProducts();
                    alert('產品儲存成功！');
                } else {
                    alert('儲存失敗');
                }
            } catch (error) {
                alert('儲存產品失敗: ' + error.message);
            }
        },

        async deleteProduct(id) {
            if (!confirm('確定要刪除此產品嗎？')) return;

            try {
                const response = await fetch(`${this.apiBase}/products/${id}`, {
                    method: 'DELETE'
                });

                if (response.ok) {
                    await this.loadProducts();
                    alert('產品刪除成功！');
                } else {
                    alert('刪除失敗');
                }
            } catch (error) {
                alert('刪除產品失敗: ' + error.message);
            }
        },

        // 類別相關方法
        async loadCategories() {
            try {
                const response = await fetch(`${this.apiBase}/categories`);
                this.categories = await response.json();
            } catch (error) {
                alert('載入類別失敗: ' + error.message);
            }
        },

        showCategoryModal(category = null) {
            this.editingCategory = category ? { ...category } : {
                categoryName: '',
                description: ''
            };
            new bootstrap.Modal(document.getElementById('categoryModal')).show();
        },

        async saveCategory() {
            try {
                const method = this.editingCategory.categoryID ? 'PUT' : 'POST';
                const url = this.editingCategory.categoryID
                    ? `${this.apiBase}/categories/${this.editingCategory.categoryID}`
                    : `${this.apiBase}/categories`;

                const response = await fetch(url, {
                    method,
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(this.editingCategory)
                });

                if (response.ok) {
                    bootstrap.Modal.getInstance(document.getElementById('categoryModal')).hide();
                    await this.loadCategories();
                    alert('類別儲存成功！');
                } else {
                    alert('儲存失敗');
                }
            } catch (error) {
                alert('儲存類別失敗: ' + error.message);
            }
        },

        async deleteCategory(id) {
            if (!confirm('確定要刪除此類別嗎？')) return;

            try {
                const response = await fetch(`${this.apiBase}/categories/${id}`, {
                    method: 'DELETE'
                });

                if (response.ok) {
                    await this.loadCategories();
                    alert('類別刪除成功！');
                } else {
                    alert('刪除失敗');
                }
            } catch (error) {
                alert('刪除類別失敗: ' + error.message);
            }
        },

        // 客戶相關方法
        async loadCustomers() {
            try {
                const response = await fetch(`${this.apiBase}/customers`);
                this.customers = await response.json();
            } catch (error) {
                alert('載入客戶失敗: ' + error.message);
            }
        },

        showCustomerModal(customer = null) {
            this.editingCustomer = customer ? { ...customer } : {
                customerID: '',
                companyName: '',
                contactName: '',
                contactTitle: '',
                address: '',
                city: '',
                postalCode: '',
                country: '',
                phone: '',
                fax: ''
            };
            new bootstrap.Modal(document.getElementById('customerModal')).show();
        },

        async saveCustomer() {
            try {
                const isEdit = this.editingCustomer.customerID &&
                    this.customers.some(c => c.customerID === this.editingCustomer.customerID);
                const method = isEdit ? 'PUT' : 'POST';
                const url = isEdit
                    ? `${this.apiBase}/customers/${this.editingCustomer.customerID}`
                    : `${this.apiBase}/customers`;

                const response = await fetch(url, {
                    method,
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(this.editingCustomer)
                });

                if (response.ok) {
                    bootstrap.Modal.getInstance(document.getElementById('customerModal')).hide();
                    await this.loadCustomers();
                    alert('客戶儲存成功！');
                } else {
                    alert('儲存失敗');
                }
            } catch (error) {
                alert('儲存客戶失敗: ' + error.message);
            }
        },

        async deleteCustomer(id) {
            if (!confirm('確定要刪除此客戶嗎？')) return;

            try {
                const response = await fetch(`${this.apiBase}/customers/${id}`, {
                    method: 'DELETE'
                });

                if (response.ok) {
                    await this.loadCustomers();
                    alert('客戶刪除成功！');
                } else {
                    alert('刪除失敗');
                }
            } catch (error) {
                alert('刪除客戶失敗: ' + error.message);
            }
        }
    }
}).mount('#app');