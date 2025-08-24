// Dashboard yüklendiğinde istatistikleri yükle
document.addEventListener('DOMContentLoaded', function() {
    loadEmailStats();
    
    // E-posta silme formunu dinle
    document.getElementById('deleteForm').addEventListener('submit', function(e) {
        e.preventDefault();
        deleteEmails();
    });
});

// E-posta istatistiklerini yükle
async function loadEmailStats() {
    try {
        console.log('📊 İstatistikler yükleniyor...');

        const response = await fetch('/api/email-stats');
        console.log('📡 API yanıtı:', response.status, response.statusText);

        if (!response.ok) {
            if (response.status === 401) {
                console.error('❌ Oturum açılmamış, ana sayfaya yönlendiriliyor...');
                window.location.href = '/';
                return;
            }
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        console.log('📊 İstatistik verileri:', data);

        if (data.error) {
            console.error('❌ API hatası:', data.error);
            showResult('statsResult', `İstatistik hatası: ${data.error}`, 'danger');
            return;
        }

        document.getElementById('totalEmails').textContent = data.totalCount || 0;
        document.getElementById('unreadEmails').textContent = data.unreadCount || 0;
        console.log('✅ İstatistikler başarıyla yüklendi');

    } catch (error) {
        console.error('❌ İstatistik yükleme hatası:', error);
        console.error('Hata detayı:', error.message);

        if (error.name === 'TypeError' && error.message.includes('fetch')) {
            showResult('statsResult', 'Sunucuya bağlanılamıyor. Lütfen sayfayı yenileyin.', 'warning');
        } else {
            showResult('statsResult', `İstatistik yükleme hatası: ${error.message}`, 'danger');
        }
    }
}

// Tüm e-postaları okundu olarak işaretle
async function markAllAsRead() {
    try {
        const button = event.target;
        const originalText = button.innerHTML;
        
        // Butonu devre dışı bırak
        button.disabled = true;
        button.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>İşleniyor...';
        
        console.log('📧 Tüm e-postalar okundu olarak işaretleniyor...');
        
        const response = await fetch('/api/mark-as-read', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        const data = await response.json();
        
        if (response.ok) {
            showResult('markReadResult', data.message, 'success');
            // İstatistikleri yenile
            loadEmailStats();
        } else {
            showResult('markReadResult', `Hata: ${data.error}`, 'danger');
        }
        
    } catch (error) {
        console.error('❌ E-posta işaretleme hatası:', error);
        showResult('markReadResult', `Hata: ${error.message}`, 'danger');
    } finally {
        // Butonu geri yükle
        button.disabled = false;
        button.innerHTML = originalText;
    }
}

// Belirli kriterlere göre e-postaları sil
async function deleteEmails() {
    try {
        const beforeDate = document.getElementById('beforeDate').value;
        const minSizeKB = document.getElementById('minSizeKB').value;
        
        if (!beforeDate && !minSizeKB) {
            showResult('deleteResult', 'Lütfen en az bir kriter belirtin!', 'warning');
            return;
        }
        
        const button = document.querySelector('#deleteForm button[type="submit"]');
        const originalText = button.innerHTML;
        
        // Butonu devre dışı bırak
        button.disabled = true;
        button.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>İşleniyor...';
        
        console.log('🗑️ E-postalar siliniyor...', { beforeDate, minSizeKB });
        
        const response = await fetch('/api/delete-emails', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ beforeDate, minSizeKB })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            showResult('deleteResult', data.message, 'success');
            // İstatistikleri yenile
            loadEmailStats();
            // Formu temizle
            document.getElementById('deleteForm').reset();
        } else {
            showResult('deleteResult', `Hata: ${data.error}`, 'danger');
        }
        
    } catch (error) {
        console.error('❌ E-posta silme hatası:', error);
        showResult('deleteResult', `Hata: ${error.message}`, 'danger');
    } finally {
        // Butonu geri yükle
        const button = document.querySelector('#deleteForm button[type="submit"]');
        button.disabled = false;
        button.innerHTML = '<i class="fas fa-trash me-2"></i>E-postaları Sil';
    }
}

// Sonuç mesajını göster
function showResult(elementId, message, type) {
    const element = document.getElementById(elementId);
    
    element.innerHTML = `
        <div class="alert alert-${type} alert-dismissible fade show" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
    
    // 5 saniye sonra otomatik olarak gizle
    setTimeout(() => {
        if (element.firstChild) {
            element.firstChild.remove();
        }
    }, 5000);
}

// Sayfa yenileme butonu ekle
function addRefreshButton() {
    const refreshButton = document.createElement('button');
    refreshButton.className = 'btn btn-outline-secondary btn-sm ms-2';
    refreshButton.innerHTML = '<i class="fas fa-sync-alt"></i>';
    refreshButton.onclick = loadEmailStats;
    
    const statsTitle = document.querySelector('.stats-card h3');
    if (statsTitle) {
        statsTitle.parentNode.appendChild(refreshButton);
    }
}
