Add-Type -AssemblyName System.Drawing

$root = "android/app/src/main/res"
$densities = @{
  "mipmap-mdpi" = @{ legacy = 48; foreground = 108 }
  "mipmap-hdpi" = @{ legacy = 72; foreground = 162 }
  "mipmap-xhdpi" = @{ legacy = 96; foreground = 216 }
  "mipmap-xxhdpi" = @{ legacy = 144; foreground = 324 }
  "mipmap-xxxhdpi" = @{ legacy = 192; foreground = 432 }
}

function New-Brush($color) {
  return [System.Drawing.SolidBrush]::new([System.Drawing.ColorTranslator]::FromHtml($color))
}

function New-Pen($color, $width) {
  $pen = [System.Drawing.Pen]::new([System.Drawing.ColorTranslator]::FromHtml($color), $width)
  $pen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
  $pen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
  $pen.LineJoin = [System.Drawing.Drawing2D.LineJoin]::Round
  return $pen
}

function New-RoundedRectPath([float]$x, [float]$y, [float]$w, [float]$h, [float]$r) {
  $path = [System.Drawing.Drawing2D.GraphicsPath]::new()
  $d = $r * 2
  $path.AddArc($x, $y, $d, $d, 180, 90)
  $path.AddArc($x + $w - $d, $y, $d, $d, 270, 90)
  $path.AddArc($x + $w - $d, $y + $h - $d, $d, $d, 0, 90)
  $path.AddArc($x, $y + $h - $d, $d, $d, 90, 90)
  $path.CloseFigure()
  return $path
}

function Draw-Rays($g, $size, $pen) {
  $rays = @(
    @(0.50, 0.14, 0.50, 0.21),
    @(0.38, 0.19, 0.34, 0.25),
    @(0.62, 0.19, 0.66, 0.25),
    @(0.30, 0.29, 0.24, 0.25),
    @(0.70, 0.29, 0.76, 0.25)
  )

  foreach ($ray in $rays) {
    $g.DrawLine($pen, $size * $ray[0], $size * $ray[1], $size * $ray[2], $size * $ray[3])
  }
}

function Draw-Mark($g, $size, $includeText) {
  $mint = New-Brush "#6FE4C4"
  $white = New-Brush "#FFFFFF"
  $whitePen = New-Pen "#FFFFFF" ($size * 0.055)
  $mintPen = New-Pen "#79E8CA" ($size * 0.035)

  Draw-Rays $g $size $mintPen

  $brain = [System.Drawing.Drawing2D.GraphicsPath]::new()
  $brain.AddBezier($size * 0.50, $size * 0.50, $size * 0.42, $size * 0.43, $size * 0.36, $size * 0.39, $size * 0.38, $size * 0.31)
  $brain.AddBezier($size * 0.38, $size * 0.31, $size * 0.39, $size * 0.24, $size * 0.47, $size * 0.23, $size * 0.50, $size * 0.30)
  $brain.AddBezier($size * 0.50, $size * 0.50, $size * 0.58, $size * 0.43, $size * 0.64, $size * 0.39, $size * 0.62, $size * 0.31)
  $brain.AddBezier($size * 0.62, $size * 0.31, $size * 0.61, $size * 0.24, $size * 0.53, $size * 0.23, $size * 0.50, $size * 0.30)
  $g.DrawPath($whitePen, $brain)
  $g.DrawLine($whitePen, $size * 0.50, $size * 0.25, $size * 0.50, $size * 0.56)

  $leftPage = [System.Drawing.Drawing2D.GraphicsPath]::new()
  $leftPage.AddBezier($size * 0.18, $size * 0.57, $size * 0.30, $size * 0.52, $size * 0.43, $size * 0.57, $size * 0.50, $size * 0.68)
  $leftPage.AddBezier($size * 0.50, $size * 0.68, $size * 0.39, $size * 0.63, $size * 0.29, $size * 0.62, $size * 0.18, $size * 0.66)
  $leftPage.CloseFigure()

  $rightPage = [System.Drawing.Drawing2D.GraphicsPath]::new()
  $rightPage.AddBezier($size * 0.82, $size * 0.57, $size * 0.70, $size * 0.52, $size * 0.57, $size * 0.57, $size * 0.50, $size * 0.68)
  $rightPage.AddBezier($size * 0.50, $size * 0.68, $size * 0.61, $size * 0.63, $size * 0.71, $size * 0.62, $size * 0.82, $size * 0.66)
  $rightPage.CloseFigure()

  $g.FillPath($mint, $leftPage)
  $g.FillPath($mint, $rightPage)
  $g.DrawPath($whitePen, $leftPage)
  $g.DrawPath($whitePen, $rightPage)
  $g.DrawLine($whitePen, $size * 0.50, $size * 0.53, $size * 0.50, $size * 0.68)
  $g.DrawBezier($whitePen, $size * 0.18, $size * 0.72, $size * 0.34, $size * 0.69, $size * 0.43, $size * 0.72, $size * 0.50, $size * 0.78)
  $g.DrawBezier($whitePen, $size * 0.82, $size * 0.72, $size * 0.66, $size * 0.69, $size * 0.57, $size * 0.72, $size * 0.50, $size * 0.78)

  if ($includeText) {
    $font = [System.Drawing.Font]::new("Arial", $size * 0.105, [System.Drawing.FontStyle]::Bold)
    $format = [System.Drawing.StringFormat]::new()
    $format.Alignment = [System.Drawing.StringAlignment]::Center
    $g.DrawString("StudyMind", $font, $white, [System.Drawing.RectangleF]::new(0, $size * 0.80, $size, $size * 0.15), $format)
    $font.Dispose()
    $format.Dispose()
  }

  $brain.Dispose()
  $leftPage.Dispose()
  $rightPage.Dispose()
  $mint.Dispose()
  $white.Dispose()
  $whitePen.Dispose()
  $mintPen.Dispose()
}

function Draw-StudyMindIcon($size, $path, [bool]$round) {
  $bmp = [System.Drawing.Bitmap]::new($size, $size)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $g.Clear([System.Drawing.Color]::Transparent)

  if ($round) {
    $bgPath = [System.Drawing.Drawing2D.GraphicsPath]::new()
    $bgPath.AddEllipse(0, 0, $size, $size)
  } else {
    $bgPath = New-RoundedRectPath 0 0 $size $size ($size * 0.22)
  }

  $bg = [System.Drawing.Drawing2D.LinearGradientBrush]::new(
    [System.Drawing.RectangleF]::new(0, 0, $size, $size),
    [System.Drawing.ColorTranslator]::FromHtml("#0B4A3F"),
    [System.Drawing.ColorTranslator]::FromHtml("#062D28"),
    [System.Drawing.Drawing2D.LinearGradientMode]::ForwardDiagonal
  )
  $g.FillPath($bg, $bgPath)
  Draw-Mark $g $size ($size -ge 144)

  $tempPath = "$path.tmp"
  $bmp.Save($tempPath, [System.Drawing.Imaging.ImageFormat]::Png)
  $bg.Dispose()
  $bgPath.Dispose()
  $g.Dispose()
  $bmp.Dispose()
  if (Test-Path -LiteralPath $path) {
    Remove-Item -LiteralPath $path -Force
  }
  Move-Item -LiteralPath $tempPath -Destination $path -Force
}

function Draw-Foreground($size, $path) {
  $bmp = [System.Drawing.Bitmap]::new($size, $size)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $g.Clear([System.Drawing.Color]::Transparent)
  Draw-Mark $g $size $false
  $tempPath = "$path.tmp"
  $bmp.Save($tempPath, [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose()
  $bmp.Dispose()
  if (Test-Path -LiteralPath $path) {
    Remove-Item -LiteralPath $path -Force
  }
  Move-Item -LiteralPath $tempPath -Destination $path -Force
}

foreach ($entry in $densities.GetEnumerator()) {
  $dir = Join-Path $root $entry.Key
  New-Item -ItemType Directory -Force -Path $dir | Out-Null
  Draw-StudyMindIcon $entry.Value.legacy (Join-Path $dir "ic_launcher.png") $false
  Draw-StudyMindIcon $entry.Value.legacy (Join-Path $dir "ic_launcher_round.png") $true
  Draw-Foreground $entry.Value.foreground (Join-Path $dir "ic_launcher_foreground.png")
}
