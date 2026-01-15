# Script de diagnóstico Maven
$logPath = "c:\Projetos\Java\farmacia-api-main\.cursor\debug.log"

$diagnostics = @{
    timestamp = [DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds()
    location = "diagnose-maven.ps1"
    message = "Maven diagnostics"
    sessionId = "debug-session"
    runId = "run1"
    data = @{
        currentDir = (Get-Location).Path
        pomExists = (Test-Path "pom.xml")
        mvnwExists = (Test-Path "mvnw.cmd")
        mvnVersion = ""
        mvnwVersion = ""
    }
}

# Verificar versão do Maven global
try {
    $mvnOutput = & mvn --version 2>&1
    $diagnostics.data.mvnVersion = ($mvnOutput -join "`n").Substring(0, [Math]::Min(200, ($mvnOutput -join "`n").Length))
} catch {
    $diagnostics.data.mvnVersion = "Maven não encontrado no PATH"
}

# Verificar versão do Maven wrapper
if ($diagnostics.data.mvnwExists) {
    try {
        $mvnwOutput = & .\mvnw.cmd --version 2>&1
        $diagnostics.data.mvnwVersion = ($mvnwOutput -join "`n").Substring(0, [Math]::Min(200, ($mvnwOutput -join "`n").Length))
    } catch {
        $diagnostics.data.mvnwVersion = "Erro ao executar mvnw"
    }
}

# Escrever log
$logEntry = ($diagnostics | ConvertTo-Json -Compress -Depth 10) + "`n"
Add-Content -Path $logPath -Value $logEntry -ErrorAction SilentlyContinue

Write-Host "Diagnóstico completo. Verifique o log em: $logPath"

