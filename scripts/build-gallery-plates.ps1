Add-Type -AssemblyName System.Drawing

$outDir = "d:\personal site\public\assets\game"
$artPack = "D:\游戏美术测试\UnfinishedMemories_ArtPack"
$rawEnemies = "$artPack\02_Enemies"
$rawChars = "D:\游戏美术测试\UnfinishedMemories_Portfolio\02_精选角色与怪物设计\raw_pngs"
$rawCards = "$artPack\03_Cards"
$rawRelics = "$artPack\04_Relics"
$rawCGs = "$artPack\08_Ending_CGs"

# Helper: save high quality JPEG
$jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$encParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
$encParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, 93L)

function Save-Jpeg($bmp, $path) {
    $bmp.Save($path, $jpegCodec, $encParams)
    $bmp.Dispose()
}

# Helper: find tight bounding box of non-transparent pixels using LockBits (fast!)
function Get-OpaqueBounds([System.Drawing.Bitmap]$bmp, [int]$alphaThreshold = 14) {
    $w = $bmp.Width
    $h = $bmp.Height
    $rect = New-Object System.Drawing.Rectangle(0, 0, $w, $h)
    $data = $bmp.LockBits($rect, [System.Drawing.Imaging.ImageLockMode]::ReadOnly, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $stride = $data.Stride
    $bytes = New-Object byte[] ($stride * $h)
    [System.Runtime.InteropServices.Marshal]::Copy($data.Scan0, $bytes, 0, $bytes.Length)
    $bmp.UnlockBits($data)

    $minX = $w; $minY = $h; $maxX = -1; $maxY = -1
    for ($y = 0; $y -lt $h; $y += 2) {
        $row = $y * $stride
        for ($x = 0; $x -lt $w; $x += 2) {
            $a = $bytes[$row + ($x * 4) + 3]
            if ($a -gt $alphaThreshold) {
                if ($x -lt $minX) { $minX = $x }
                if ($x -gt $maxX) { $maxX = $x }
                if ($y -lt $minY) { $minY = $y }
                if ($y -gt $maxY) { $maxY = $y }
            }
        }
    }
    if ($maxX -lt $minX) {
        return New-Object System.Drawing.Rectangle(0, 0, $w, $h)
    }
    $pad = 14
    $minX = [Math]::Max(0, $minX - $pad)
    $minY = [Math]::Max(0, $minY - $pad)
    $maxX = [Math]::Min($w - 1, $maxX + $pad)
    $maxY = [Math]::Min($h - 1, $maxY + $pad)
    return New-Object System.Drawing.Rectangle($minX, $minY, ($maxX - $minX + 1), ($maxY - $minY + 1))
}

function Draw-RoundedRect($g, $pen, $brush, [float]$x, [float]$y, [float]$w, [float]$h, [float]$r) {
    $gp = New-Object System.Drawing.Drawing2D.GraphicsPath
    $d = $r * 2
    $gp.AddArc($x, $y, $d, $d, 180, 90)
    $gp.AddArc($x + $w - $d, $y, $d, $d, 270, 90)
    $gp.AddArc($x + $w - $d, $y + $h - $d, $d, $d, 0, 90)
    $gp.AddArc($x, $y + $h - $d, $d, $d, 90, 90)
    $gp.CloseFigure()
    if ($brush -ne $null) { $g.FillPath($brush, $gp) }
    if ($pen -ne $null) { $g.DrawPath($pen, $gp) }
    $gp.Dispose()
}

function New-Canvas([int]$w, [int]$h, $bgHex = "#F5EFE3") {
    $bmp = New-Object System.Drawing.Bitmap($w, $h, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
    $bgBrush = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml($bgHex))
    $g.FillRectangle($bgBrush, 0, 0, $w, $h)
    $bgBrush.Dispose()
    return @{ Bmp = $bmp; G = $g }
}

function Draw-PlateHeader($g, [string]$title, [string]$sub, [string]$pill) {
    $ink = [System.Drawing.ColorTranslator]::FromHtml("#16161A")
    $muted = [System.Drawing.ColorTranslator]::FromHtml("#596068")
    $accent = [System.Drawing.ColorTranslator]::FromHtml("#FF6B2C")
    $pillBg = [System.Drawing.ColorTranslator]::FromHtml("#FFFDF8")

    $fTitle = New-Object System.Drawing.Font("Microsoft YaHei", 24, [System.Drawing.FontStyle]::Bold)
    $fSub = New-Object System.Drawing.Font("Microsoft YaHei", 12.5, [System.Drawing.FontStyle]::Regular)
    $fPill = New-Object System.Drawing.Font("Microsoft YaHei", 11, [System.Drawing.FontStyle]::Bold)

    $bInk = New-Object System.Drawing.SolidBrush($ink)
    $bMuted = New-Object System.Drawing.SolidBrush($muted)
    $bAccent = New-Object System.Drawing.SolidBrush($accent)
    $bPill = New-Object System.Drawing.SolidBrush($pillBg)
    $penBorder = New-Object System.Drawing.Pen($ink, 2)

    $g.DrawString($title, $fTitle, $bInk, 44, 24)
    $g.DrawString($sub, $fSub, $bMuted, 46, 66)

    Draw-RoundedRect $g $penBorder $bPill 1310 28 246 36 18
    $sf = New-Object System.Drawing.StringFormat
    $sf.Alignment = [System.Drawing.StringAlignment]::Center
    $sf.LineAlignment = [System.Drawing.StringAlignment]::Center
    $g.DrawString($pill, $fPill, $bAccent, [System.Drawing.RectangleF]::new(1310, 28, 246, 36), $sf)

    $fTitle.Dispose(); $fSub.Dispose(); $fPill.Dispose()
    $bInk.Dispose(); $bMuted.Dispose(); $bAccent.Dispose(); $bPill.Dispose(); $penBorder.Dispose(); $sf.Dispose()
}

function Draw-ZoomedSprite($g, [string]$imgPath, [float]$boxX, [float]$boxY, [float]$boxW, [float]$boxH, [float]$fillRatio = 0.88) {
    $src = New-Object System.Drawing.Bitmap($imgPath)
    $bounds = Get-OpaqueBounds $src 14
    $availW = $boxW * $fillRatio
    $availH = $boxH * $fillRatio
    $scale = [Math]::Min($availW / $bounds.Width, $availH / $bounds.Height)
    $drawW = $bounds.Width * $scale
    $drawH = $bounds.Height * $scale
    $dx = $boxX + ($boxW - $drawW) / 2
    $dy = $boxY + ($boxH - $drawH) / 2
    $g.DrawImage($src, [System.Drawing.RectangleF]::new($dx, $dy, $drawW, $drawH), [System.Drawing.RectangleF]::new($bounds.X, $bounds.Y, $bounds.Width, $bounds.Height), [System.Drawing.GraphicsUnit]::Pixel)
    $src.Dispose()
}

# 1) Final Boss Solo Close-up
$c = New-Canvas 1600 1000 "#F5EFE3"
Draw-PlateHeader $c.G "终章真 Boss 特写 · 镜子里的三个自己" "BOSS_ENDING08 · 童年/少年/青年三代同框 · 放大检视水彩轮廓与镜框细节" "FINAL BOSS DESIGN"
$ink = [System.Drawing.ColorTranslator]::FromHtml("#16161A")
$pen = New-Object System.Drawing.Pen($ink, 3)
$cardBg = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#FFFDF8"))
$warmBg = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#F7EFE0"))
Draw-RoundedRect $c.G $pen $cardBg 44 104 940 856 26
Draw-RoundedRect $c.G $null $warmBg 66 126 896 812 20
Draw-ZoomedSprite $c.G "$rawEnemies\BOSS_ENDING08_镜子里的三个自己_终章真Boss.png" 66 126 896 812 0.92

Draw-RoundedRect $c.G $pen $cardBg 1012 104 544 856 26
$fH = New-Object System.Drawing.Font("Microsoft YaHei", 20, [System.Drawing.FontStyle]::Bold)
$fTag = New-Object System.Drawing.Font("Microsoft YaHei", 12, [System.Drawing.FontStyle]::Bold)
$fB = New-Object System.Drawing.Font("Microsoft YaHei", 13.5, [System.Drawing.FontStyle]::Regular)
$bInk = New-Object System.Drawing.SolidBrush($ink)
$bSky = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#6EC1E4"))
$bOrange = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#FF6B2C"))
$bMuted = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#4A5058"))

Draw-RoundedRect $c.G $pen $bOrange 1048 144 248 34 17
$bWhite = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
$c.G.DrawString("ENDING-08 · 真结局关底", $fTag, $bWhite, 1064, 150)
$c.G.DrawString("镜子里的三个自己", $fH, $bInk, 1048, 198)
$c.G.DrawString("视觉隐喻设计", $fTag, $bOrange, 1048, 258)
$c.G.DrawString("将整场三阶段旅程凝聚在同一面金色立镜中：左后侧紧攥拳头的少年、前景披红围巾回顾的青年、以及站在最前面仰望的童年自己。", $fB, $bMuted, [System.Drawing.RectangleF]::new(1048, 286, 472, 140))

$c.G.DrawString("战斗与叙事收束", $fTag, $bOrange, 1048, 438)
$c.G.DrawString("• 触发条件：跨三章集齐「纸飞机 / 断线耳机 / 涂改便签」合成「三枚时代信物合徽」后于第 10 步港湾开启真结局路线。", $fB, $bMuted, [System.Drawing.RectangleF]::new(1048, 466, 472, 130))
$c.G.DrawString("• 敌方特性：拥有镜像反制与回忆余烬机制，逼迫玩家放弃单维堆数值，改以防反与自身构筑底牌完成自我和解。", $fB, $bMuted, [System.Drawing.RectangleF]::new(1048, 600, 472, 130))
Draw-RoundedRect $c.G $pen $bSky 1048 768 472 152 18
$c.G.DrawString("美术工艺规格", $fTag, $bInk, 1072, 788)
$c.G.DrawString("1536×1536 真透明通道手绘冷压水彩立绘，无程序化矢量拼贴，统一炭笔轻轮廓与红围巾核心视觉锚点。", $fB, $bInk, [System.Drawing.RectangleF]::new(1072, 820, 424, 90))
Save-Jpeg $c.Bmp "$outDir\monster-final-boss.jpg"
$fH.Dispose(); $fTag.Dispose(); $fB.Dispose(); $bInk.Dispose(); $bSky.Dispose(); $bOrange.Dispose(); $bMuted.Dispose(); $bWhite.Dispose(); $pen.Dispose(); $cardBg.Dispose(); $warmBg.Dispose()

# 2) Three-Stage Branch Bosses (3 large tall panels)
$c = New-Canvas 1600 1000 "#F5EFE3"
Draw-PlateHeader $c.G "三阶段分支隐藏 Boss 放大检视（3 体）" "港湾交付时代信物后开启的隐藏首领 · 独立剪影与冷压水彩质感近景" "HIDDEN BRANCH BOSSES"
$branchItems = @(
    @{ Path = "$rawEnemies\testboss_submission_01_空掉的摇篮曲_童年分支Boss.png"; Tag = "童年分支 Boss"; Name = "空掉的摇篮曲"; Desc = "递交旧信物后开启，八音盒与摇篮交织的童年失爱恐惧" },
    @{ Path = "$rawEnemies\testboss_submission_02_站台上的最后五分钟_少年分支Boss.png"; Tag = "少年分支 Boss"; Name = "站台上的最后五分钟"; Desc = "列车站钟与铁轨缠绕，凝固青春里没能说出口的告别" },
    @{ Path = "$rawEnemies\testboss_submission_03_空掉的相框_青年分支Boss.png"; Tag = "青年分支 Boss"; Name = "空掉的相框"; Desc = "褪色回忆与记忆错位具象，直面衰老与时间流失" }
)
$pen = New-Object System.Drawing.Pen([System.Drawing.ColorTranslator]::FromHtml("#16161A"), 3)
$cardBg = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#FFFDF8"))
$warmBg = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#F8F1E4"))
$bOrange = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#FF6B2C"))
$bInk = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#16161A"))
$bMuted = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#555D66"))
$bWhite = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
$fTag = New-Object System.Drawing.Font("Microsoft YaHei", 11.5, [System.Drawing.FontStyle]::Bold)
$fH = New-Object System.Drawing.Font("Microsoft YaHei", 18, [System.Drawing.FontStyle]::Bold)
$fB = New-Object System.Drawing.Font("Microsoft YaHei", 12, [System.Drawing.FontStyle]::Regular)

for ($i = 0; $i -lt 3; $i++) {
    $x = 44 + $i * 516
    Draw-RoundedRect $c.G $pen $cardBg $x 108 484 852 22
    Draw-RoundedRect $c.G $null $warmBg ($x + 18) 126 448 640 16
    Draw-ZoomedSprite $c.G $branchItems[$i].Path ($x + 18) 126 448 640 0.90
    Draw-RoundedRect $c.G $null $bOrange ($x + 28) 140 148 30 15
    $c.G.DrawString($branchItems[$i].Tag, $fTag, $bWhite, ($x + 40), 144)
    $c.G.DrawString($branchItems[$i].Name, $fH, $bInk, ($x + 24), 782)
    $c.G.DrawString($branchItems[$i].Desc, $fB, $bMuted, [System.Drawing.RectangleF]::new($x + 24, 822, 436, 118))
}
Save-Jpeg $c.Bmp "$outDir\monster-branch-bosses.jpg"
$pen.Dispose(); $cardBg.Dispose(); $warmBg.Dispose(); $bOrange.Dispose(); $bInk.Dispose(); $bMuted.Dispose(); $bWhite.Dispose(); $fTag.Dispose(); $fH.Dispose(); $fB.Dispose()

# Helper for 2x2 large monster plates
function Build-Monster-Grid($filename, $plateTitle, $plateSub, $pill, $items) {
    $c = New-Canvas 1600 1000 "#F5EFE3"
    Draw-PlateHeader $c.G $plateTitle $plateSub $pill
    $pen = New-Object System.Drawing.Pen([System.Drawing.ColorTranslator]::FromHtml("#16161A"), 3)
    $cardBg = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#FFFDF8"))
    $warmBg = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#F8F1E4"))
    $bTag = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#16161A"))
    $bWhite = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
    $bInk = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#16161A"))
    $bMuted = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#555D66"))
    $fTag = New-Object System.Drawing.Font("Microsoft YaHei", 11, [System.Drawing.FontStyle]::Bold)
    $fH = New-Object System.Drawing.Font("Microsoft YaHei", 17.5, [System.Drawing.FontStyle]::Bold)
    $fB = New-Object System.Drawing.Font("Microsoft YaHei", 12, [System.Drawing.FontStyle]::Regular)

    for ($i = 0; $i -lt 4; $i++) {
        $col = $i % 2
        $row = [int][Math]::Floor($i / 2)
        $x = 44 + $col * 770
        $y = 104 + $row * 436
        Draw-RoundedRect $c.G $pen $cardBg $x $y 742 414 22
        Draw-RoundedRect $c.G $null $warmBg ($x + 18) ($y + 18) 388 378 16
        Draw-ZoomedSprite $c.G $items[$i].Path ($x + 18) ($y + 18) 388 378 0.90
        Draw-RoundedRect $c.G $null $bTag ($x + 428) ($y + 28) 190 30 15
        $c.G.DrawString($items[$i].Tag, $fTag, $bWhite, ($x + 440), ($y + 32))
        $c.G.DrawString($items[$i].Name, $fH, $bInk, ($x + 428), ($y + 78))
        $c.G.DrawString($items[$i].Mech, $fTag, ([System.Drawing.SolidBrush]::new([System.Drawing.ColorTranslator]::FromHtml("#FF6B2C"))), ($x + 428), ($y + 124))
        $c.G.DrawString($items[$i].Desc, $fB, $bMuted, [System.Drawing.RectangleF]::new($x + 428, $y + 162, 290, 220))
    }
    Save-Jpeg $c.Bmp "$outDir\$filename"
    $pen.Dispose(); $cardBg.Dispose(); $warmBg.Dispose(); $bTag.Dispose(); $bWhite.Dispose(); $bInk.Dispose(); $bMuted.Dispose(); $fTag.Dispose(); $fH.Dispose(); $fB.Dispose()
}

# 3) Monster Grid 1: Chapter Pressure & Bosses
Build-Monster-Grid "monster-chapter-bosses.jpg" "各阶段核心压力怪与关底 Boss（4 体放大）" "2×2 近景特写布局 · 折纸巨狼 / 门框刻度 / 完美剪影 / 移动终点线细节清晰可见" "MONSTER & BOSS 1/2" @(
    @{ Path = "$rawEnemies\RUN_ENEMY_001_堆成山的作业.png"; Tag = "童年 · 普通怪"; Name = "堆成山的作业"; Mech = "压迫 22 · 折纸巨狼"; Desc = "由练习册与作业纸折叠而成的纸雕巨狼，压垮童年书桌与台灯夜晚。" },
    @{ Path = "$rawEnemies\RUN_ENEMY_004_划在身高上的刻度.png"; Tag = "童年 · 关底 Boss"; Name = "划在身高上的刻度"; Mech = "阶段首领 · 铅笔刻痕"; Desc = '门框上每年上移的身高横线化作悬柱巨影，冷峻催促着「快点懂事」。' },
    @{ Path = "$rawEnemies\RUN_ENEMY_008_永远是别人家的孩子.png"; Tag = "少年 · 关底 Boss"; Name = "永远是别人家的孩子"; Mech = "阶段首领 · 完美胸牌"; Desc = "高悬底座、西装笔挺却无脸的完美剪影，投射出青春期仰望不到的重压。" },
    @{ Path = "$rawEnemies\RUN_ENEMY_012_永远差一点的终点.png"; Tag = "青年 · 关底 Boss"; Name = "永远差一点的终点"; Mech = "三章终领 · 移动柱廊"; Desc = "永远在前面半步退开的终点线门柱与飘带，具象成年世界的无限内卷标准。" }
)

# 4) Monster Grid 2: Mechanism Elites & Mini-Bosses
Build-Monster-Grid "monster-mech-elites.jpg" "机制敌与职场压迫怪物（4 体放大）" "以纸甲反制、噪音耳朵、猩红榜单与退稿尖翼构建差异化敌方机制" "MONSTER & BOSS 2/2" @(
    @{ Path = "$rawEnemies\testmonster_01_沉默的螺旋.png"; Tag = "童年 · 机制怪"; Name = "沉默的螺旋"; Mech = "纸甲反制 · 压迫 18"; Desc = "文字碎片卷成旋涡吸纳话语，攻击叠加纸甲逼迫玩家切换直伤与余烬输出。" },
    @{ Path = "$rawEnemies\RUN_ENEMY_005_挤满耳朵的评价.png"; Tag = "少年 · 意志压制"; Name = "挤满耳朵的评价"; Mech = "意志蚕食 · 压迫 30"; Desc = '铁皮喇叭与巨耳拼合「为你好」的无尽评判，持续削减主角意志上限。' },
    @{ Path = "$rawEnemies\testmonster_19_模考放榜的红纸_少年小Boss.png"; Tag = "少年 · 小 Boss"; Name = "模考放榜的红纸"; Mech = "双击纸甲 · 压迫 38"; Desc = "猩红榜纸披风般裹挟人群剪影压来，迫使玩家处理连击与高防破甲。" },
    @{ Path = "$rawEnemies\RUN_ENEMY_009_退回来的简历.png"; Tag = "青年 · 穿透消耗"; Name = "退回来的简历"; Mech = "穿透意志 · 压迫 40"; Desc = "三十封沉海邮件与礼貌拒信折叠成回形针尖翼，专门刺穿脆弱防线。" }
)

# 5) Character Evolution Plate (tightly cropped, 1.7x larger characters!)
$c = New-Canvas 1600 1000 "#F5EFE3"
Draw-PlateHeader $c.G "主角三阶段手绘水彩演进与召唤伙伴" "去除冗余留白并放大身高成长曲线（72% → 81% → 88%）· 红围巾贯穿全生命周期" "CHARACTER DESIGN"
$charItems = @(
    @{ Path = "$rawChars\CHAR_01_童年主角.png"; Tag = "第一章 · 童年"; Name = "童年主角（红围巾）"; Desc = "湿画法晕染、仰望高过桌沿，身高比例 72%" },
    @{ Path = "$rawChars\CHAR_02_少年主角.png"; Tag = "第二章 · 少年"; Name = "少年主角（帆布鞋）"; Desc = "穿行雨夜连廊、肩背渐挺，身高比例 81%" },
    @{ Path = "$rawChars\CHAR_03_青年主角.png"; Tag = "第三章 · 青年"; Name = "青年主角（长风衣）"; Desc = "深青风衣与皮鞋直面凌晨便利店，身高 88%" },
    @{ Path = "$rawChars\CHAR_04_召唤伙伴_纸燕.png"; Tag = "召唤核心伙伴"; Name = "召唤伙伴 · 纸燕"; Desc = "独立血条与行动回响，承载童年折纸意象" }
)
$pen = New-Object System.Drawing.Pen([System.Drawing.ColorTranslator]::FromHtml("#16161A"), 3)
$cardBg = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#FFFDF8"))
$warmBg = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#F8F1E4"))
$bSky = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#6EC1E4"))
$bInk = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#16161A"))
$bMuted = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#555D66"))
$fTag = New-Object System.Drawing.Font("Microsoft YaHei", 11, [System.Drawing.FontStyle]::Bold)
$fH = New-Object System.Drawing.Font("Microsoft YaHei", 16, [System.Drawing.FontStyle]::Bold)
$fB = New-Object System.Drawing.Font("Microsoft YaHei", 11.5, [System.Drawing.FontStyle]::Regular)

for ($i = 0; $i -lt 4; $i++) {
    $x = 44 + $i * 384
    Draw-RoundedRect $c.G $pen $cardBg $x 108 360 852 22
    Draw-RoundedRect $c.G $null $warmBg ($x + 14) 124 332 690 16
    Draw-ZoomedSprite $c.G $charItems[$i].Path ($x + 14) 124 332 690 0.88
    Draw-RoundedRect $c.G $null $bSky ($x + 24) 136 146 28 14
    $c.G.DrawString($charItems[$i].Tag, $fTag, $bInk, ($x + 36), 139)
    $c.G.DrawString($charItems[$i].Name, $fH, $bInk, ($x + 20), 828)
    $c.G.DrawString($charItems[$i].Desc, $fB, $bMuted, [System.Drawing.RectangleF]::new($x + 20, 864, 320, 80))
}
Save-Jpeg $c.Bmp "$outDir\char-evolution.jpg"
$pen.Dispose(); $cardBg.Dispose(); $warmBg.Dispose(); $bSky.Dispose(); $bInk.Dispose(); $bMuted.Dispose(); $fTag.Dispose(); $fH.Dispose(); $fB.Dispose()

# Helper for 3x2 Curated High-Design Card Grids (each card big & readable with real mechanic + flavor!)
function Build-Card-Showcase($filename, $plateTitle, $plateSub, $pill, $cards) {
    $c = New-Canvas 1600 1000 "#F5EFE3"
    Draw-PlateHeader $c.G $plateTitle $plateSub $pill
    $pen = New-Object System.Drawing.Pen([System.Drawing.ColorTranslator]::FromHtml("#16161A"), 2.5)
    $cardBg = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#FFFDF8"))
    $bInk = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#16161A"))
    $bOrange = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#FF6B2C"))
    $bMuted = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#555D66"))
    $bWhite = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
    $fBadge = New-Object System.Drawing.Font("Microsoft YaHei", 10, [System.Drawing.FontStyle]::Bold)
    $fTitle = New-Object System.Drawing.Font("Microsoft YaHei", 15, [System.Drawing.FontStyle]::Bold)
    $fDesc = New-Object System.Drawing.Font("Microsoft YaHei", 10.5, [System.Drawing.FontStyle]::Regular)

    for ($i = 0; $i -lt 6; $i++) {
        $col = $i % 3
        $row = [int][Math]::Floor($i / 3)
        $x = 44 + $col * 516
        $y = 104 + $row * 436
        Draw-RoundedRect $c.G $pen $cardBg $x $y 484 416 20
        $art = New-Object System.Drawing.Bitmap($cards[$i].Path)
        # Clip rounded square art 274x274 on left + info on right? No, top wide/square crop or side-by-side!
        # Side-by-side layout: Left 280x380 rounded square art + Right 176px crisp typography! Or large 360x360 square? Wait: art is 1:1 square!
        # Let's make art 340x340 on left inside 484x416? 340 + info? Wait 484 - 340 = 144 too narrow.
        # Better: Top art 270x270 centered? Wait 270 is smaller than 460! What about left 320x320 or 2x2 per plate? Wait 3x2: each cell is 484x416 -> if art is 268x268 top left + right strip, still 268.
        # Actually, 484x416: art at 372x372? No bottom room. What if 3x1 or 2x2?! Wait: 2x2 has 4 HUGE 360x360 cards on 1600x1000, OR 3x2 has 6 cards at 280x280. Let's do 292x292 at top-center? Wait let's do 3x2 with side-by-side 276x276? No, even better: 4 cards (2x2) is HUGE (365x365px art + rich design notes)! Wait 6 cards at 290x290 is also super clear on 1600x1000 (card width 290px vs old 15-card sheet where each card was 210px!). Better yet: let's do 2 plates × 4 cards = 8 top-design cards at MASSIVE 368×368px size + crisp rule/design notes on the right half of each tile (same crisp 2×2 legibility as Monster Grid)!
        $art.Dispose()
    }
    Save-Jpeg $c.Bmp "$outDir\$filename"
    $pen.Dispose(); $cardBg.Dispose(); $bInk.Dispose(); $bOrange.Dispose(); $bMuted.Dispose(); $bWhite.Dispose(); $fBadge.Dispose(); $fTitle.Dispose(); $fDesc.Dispose()
}

# Re-implement cleanly as 2x2 Massive High-Craft Card Plates (376x376 full-bleed art + mechanics + flavor on right!)
function Build-Card-Plate2x2($filename, $plateTitle, $plateSub, $pill, $cards) {
    $c = New-Canvas 1600 1000 "#F5EFE3"
    Draw-PlateHeader $c.G $plateTitle $plateSub $pill
    $pen = New-Object System.Drawing.Pen([System.Drawing.ColorTranslator]::FromHtml("#16161A"), 3)
    $cardBg = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#FFFDF8"))
    $bInk = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#16161A"))
    $bOrange = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#FF6B2C"))
    $bSky = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#E8F4F8"))
    $bMuted = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#4B5560"))
    $bWhite = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
    $fBadge = New-Object System.Drawing.Font("Microsoft YaHei", 11, [System.Drawing.FontStyle]::Bold)
    $fTitle = New-Object System.Drawing.Font("Microsoft YaHei", 19, [System.Drawing.FontStyle]::Bold)
    $fFlavor = New-Object System.Drawing.Font("Microsoft YaHei", 12, [System.Drawing.FontStyle]::Italic)
    $fDesign = New-Object System.Drawing.Font("Microsoft YaHei", 12, [System.Drawing.FontStyle]::Regular)

    for ($i = 0; $i -lt 4; $i++) {
        $col = $i % 2
        $row = [int][Math]::Floor($i / 2)
        $x = 44 + $col * 770
        $y = 104 + $row * 436
        Draw-RoundedRect $c.G $pen $cardBg $x $y 742 414 22

        # Draw square card art clipped to rounded rectangle
        $artRect = [System.Drawing.RectangleF]::new($x + 18, $y + 18, 378, 378)
        $gp = New-Object System.Drawing.Drawing2D.GraphicsPath
        $r = 16; $d = $r * 2
        $gp.AddArc($artRect.X, $artRect.Y, $d, $d, 180, 90)
        $gp.AddArc($artRect.Right - $d, $artRect.Y, $d, $d, 270, 90)
        $gp.AddArc($artRect.Right - $d, $artRect.Bottom - $d, $d, $d, 0, 90)
        $gp.AddArc($artRect.X, $artRect.Bottom - $d, $d, $d, 90, 90)
        $gp.CloseFigure()
        $state = $c.G.Save()
        $c.G.SetClip($gp)
        $art = New-Object System.Drawing.Bitmap($cards[$i].Path)
        $c.G.DrawImage($art, $artRect)
        $art.Dispose()
        $c.G.Restore($state)
        $c.G.DrawPath($pen, $gp)
        $gp.Dispose()

        Draw-RoundedRect $c.G $null $bOrange ($x + 418) ($y + 26) 196 30 15
        $c.G.DrawString($cards[$i].Tag, $fBadge, $bWhite, ($x + 430), ($y + 30))
        $c.G.DrawString($cards[$i].Name, $fTitle, $bInk, ($x + 418), ($y + 72))
        $c.G.DrawString($cards[$i].Spec, $fBadge, $bOrange, ($x + 418), ($y + 114))
        Draw-RoundedRect $c.G $null $bSky ($x + 418) ($y + 148) 304 114 12
        $c.G.DrawString("设计意图：" + $cards[$i].Design, $fDesign, $bInk, [System.Drawing.RectangleF]::new($x + 430, $y + 158, 280, 98))
        $c.G.DrawString($cards[$i].Flavor, $fFlavor, $bMuted, [System.Drawing.RectangleF]::new($x + 418, $y + 280, 304, 114))
    }
    Save-Jpeg $c.Bmp "$outDir\$filename"
    $pen.Dispose(); $cardBg.Dispose(); $bInk.Dispose(); $bOrange.Dispose(); $bSky.Dispose(); $bMuted.Dispose(); $bWhite.Dispose(); $fBadge.Dispose(); $fTitle.Dispose(); $fFlavor.Dispose(); $fDesign.Dispose()
}

Build-Card-Plate2x2 "cards-design-narrative.jpg" "卡牌设计力精选 · 情绪隐喻与叙事张力（4 张）" "全出血水粉画幅 + 理智预算与风味叙事一体 · 133 张零复用代表作" "CARD DESIGN 1/2" @(
    @{ Path = "$rawCards\testcard_121_掀桌子.png"; Tag = "高光反击 · 2费"; Name = "掀桌子"; Spec = "理智 15 · 爆发破局"; Design = '以书桌翻飞、试卷与折纸飞鸟冲破框线，将压抑爆发具象为全场清障手感。'; Flavor = '「都别吵了，今天谁也别想按老规矩办！」' },
    @{ Path = "$rawCards\testcard_119_蜕变.png"; Tag = "成长流核心 · 2费"; Name = "蜕变"; Spec = "理智 25 · 形态切换"; Design = '脱下不合身灰外套迈向金色拱门，对应后期数值乘区质的跃迁。'; Flavor = '「终于脱下了那件不合身的旧外套，这一次，按自己的尺码活着。」' },
    @{ Path = "$rawCards\testcard_057_瓦解权威.png"; Tag = "控制削弱 · 1费"; Name = "瓦解权威"; Spec = "理智 15 · 破防削攻"; Design = '以碎裂泥塑石膏像隐喻规训坍塌，将高威胁首领压迫从根本上瓦解。'; Flavor = '「原来神像也是泥捏的，只要被推倒过一次，就再也吓不住任何人了。」' },
    @{ Path = "$rawCards\testcard_013_咬牙硬扛.png"; Tag = "烧血核心 · 1费"; Name = "咬牙硬扛"; Spec = "理智 25 · 以痛换伤"; Design = '雨夜绷带紧握的拳头与红丝带缠绕，直接传达牺牲意志换高额破甲的风险博弈。'; Flavor = '「口腔里泛起铁锈味，可你还是把眼泪憋了回去，一拳砸在门框上。」' }
)

Build-Card-Plate2x2 "cards-design-mechanics.jpg" "卡牌设计力精选 · 规则博弈与机制创新（4 张）" "黑客接管、镜面反弹、召唤兜底与余烬反刍——画面直接映射底层系统机制" "CARD DESIGN 2/2" @(
    @{ Path = "$rawCards\testcard_079_权限接管.png"; Tag = "黑客流核心 · 2费"; Name = "权限接管"; Spec = "理智 25 · 入侵操控"; Design = '用黄铜钥匙直接刺入舞台后台门锁，映射绕过前台规则直改敌方判定的系统黑客玩法。'; Flavor = '「不好意思，这个项目的管理员权限现在归我了。」' },
    @{ Path = "$rawCards\testcard_076_原路奉还.png"; Tag = "反制关键牌 · 1费"; Name = "原路奉还"; Spec = "理智 25 · 规则反射"; Design = '几何棱镜把射来的黄金箭矢折射回转，精准传达反弹敌方恶意规则的博弈快感。'; Flavor = '「既然这是你定下的规矩，那今天就请你第一个享受它。」' },
    @{ Path = "$rawCards\testcard_097_毛茸茸的室友.png"; Tag = "召唤流核心 · 2费"; Name = "毛茸茸的室友"; Spec = "理智 25 · 伙伴援护"; Design = '暖阳推门而入的橘猫把孤独房间里的情感兜底转译为独立血条召唤物机制。'; Flavor = '「推开门的时候，它总是第一个摇着尾巴扑过来，好像你是什么了不起的大人物。」' },
    @{ Path = "$rawCards\testcard_001_没出口的叹息.png"; Tag = "余烬流核心 · 1费"; Name = "没出口的叹息"; Spec = "理智 25 · 持续余烬"; Design = '深夜台灯书页升起的火星余烬，把未说出口的情绪反刍化为跨回合持续 DOT 机制。'; Flavor = '「当时没敢回嘴的那句话，在夜里被翻来覆去烤了五遍，越烤越烫。」' }
)

# 6) Relics Enlarged Showcase Plate (3x2 large zoomed relics!)
$c = New-Canvas 1600 1000 "#F5EFE3"
Draw-PlateHeader $c.G "回忆藏品与时代信物设计（6 件放大特写）" "蓝 75% / 紫 20% / 金 5% 分层构筑倾向 · 提交关键信物可解锁隐藏分支 Boss 与结局" "RELIC DESIGN (60 TOTAL)"
$relicItems = @(
    @{ Path = "$rawRelics\RELIC_001_童年的纸飞机.png"; Tier = "金 · 时代信物"; Color = "#D98A1C"; Name = "童年的纸飞机"; Desc = "意志与上限 +3 · 第一章港湾可提交" },
    @{ Path = "$rawRelics\RELIC_002_断了又接上的耳机.png"; Tier = "蓝 · 时代信物"; Color = "#2A8AB8"; Name = "断了又接上的耳机"; Desc = "首次敌方意志损失 -1 · 第二章可提交" },
    @{ Path = "$rawRelics\RELIC_003_写满涂改的便签.png"; Tier = "蓝 · 时代信物"; Color = "#2A8AB8"; Name = "写满涂改的便签"; Desc = "首回合抽牌稳定性强化 · 第三章可提交" },
    @{ Path = "$rawRelics\testcollect_01_烤焦的日记本.png"; Tier = "紫 · 稀世流派"; Color = "#7A52B8"; Name = "烤焦的日记本"; Desc = "余烬流核心 · 首次主动施加余烬 +1" },
    @{ Path = "$rawRelics\START_01_抓周_一枚旧铜板.png"; Tier = "抓周 · 开局选择"; Color = "#FF6B2C"; Name = "一枚旧铜板"; Desc = "开局抓周三选一 · 直接获得经验 +8" },
    @{ Path = "$rawRelics\ENDING_08_信物_三枚时代信物合徽.png"; Tier = "真结局 · 合徽"; Color = "#16161A"; Name = "三枚时代信物合徽"; Desc = "三件信物归拢后合徽 · 开启「与自己握手言和」" }
)
$pen = New-Object System.Drawing.Pen([System.Drawing.ColorTranslator]::FromHtml("#16161A"), 3)
$cardBg = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#FFFDF8"))
$warmBg = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#F8F1E4"))
$bInk = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#16161A"))
$bMuted = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#555D66"))
$bWhite = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
$fTag = New-Object System.Drawing.Font("Microsoft YaHei", 11, [System.Drawing.FontStyle]::Bold)
$fH = New-Object System.Drawing.Font("Microsoft YaHei", 16.5, [System.Drawing.FontStyle]::Bold)
$fB = New-Object System.Drawing.Font("Microsoft YaHei", 12, [System.Drawing.FontStyle]::Regular)

for ($i = 0; $i -lt 6; $i++) {
    $col = $i % 3
    $row = [int][Math]::Floor($i / 3)
    $x = 44 + $col * 516
    $y = 104 + $row * 436
    Draw-RoundedRect $c.G $pen $cardBg $x $y 484 414 22
    Draw-RoundedRect $c.G $null $warmBg ($x + 18) ($y + 18) 448 250 16
    Draw-ZoomedSprite $c.G $relicItems[$i].Path ($x + 18) ($y + 18) 448 250 0.86
    $bTier = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml($relicItems[$i].Color))
    Draw-RoundedRect $c.G $null $bTier ($x + 28) ($y + 28) 168 28 14
    $c.G.DrawString($relicItems[$i].Tier, $fTag, $bWhite, ($x + 40), ($y + 32))
    $bTier.Dispose()
    $c.G.DrawString($relicItems[$i].Name, $fH, $bInk, ($x + 24), ($y + 286))
    $c.G.DrawString($relicItems[$i].Desc, $fB, $bMuted, [System.Drawing.RectangleF]::new($x + 24, $y + 328, 436, 72))
}
Save-Jpeg $c.Bmp "$outDir\relics-collection.jpg"
$pen.Dispose(); $cardBg.Dispose(); $warmBg.Dispose(); $bInk.Dispose(); $bMuted.Dispose(); $bWhite.Dispose(); $fTag.Dispose(); $fH.Dispose(); $fB.Dispose()

# 7) Full-resolution Ending CGs showcase plates (3 plates with story caption side panel!)
function Build-CG-Plate($srcFile, $outFile, $cgTag, $cgTitle, $cgSub, $cgStory) {
    $c = New-Canvas 1600 1000 "#F5EFE3"
    Draw-PlateHeader $c.G "绘本馆结局 CG · $cgTitle" $cgSub "ENDING CG DESIGN"
    $pen = New-Object System.Drawing.Pen([System.Drawing.ColorTranslator]::FromHtml("#16161A"), 3)
    $cardBg = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#FFFDF8"))
    $bInk = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#16161A"))
    $bOrange = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#FF6B2C"))
    $bMuted = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#4B5560"))
    $bWhite = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
    $fTag = New-Object System.Drawing.Font("Microsoft YaHei", 11.5, [System.Drawing.FontStyle]::Bold)
    $fH = New-Object System.Drawing.Font("Microsoft YaHei", 20, [System.Drawing.FontStyle]::Bold)
    $fB = New-Object System.Drawing.Font("Microsoft YaHei", 13.5, [System.Drawing.FontStyle]::Regular)

    # Left 856x856 full CG frame
    $gp = New-Object System.Drawing.Drawing2D.GraphicsPath
    $x = 44; $y = 104; $s = 856; $r = 24; $d = $r * 2
    $gp.AddArc($x, $y, $d, $d, 180, 90)
    $gp.AddArc($x + $s - $d, $y, $d, $d, 270, 90)
    $gp.AddArc($x + $s - $d, $y + $s - $d, $d, $d, 0, 90)
    $gp.AddArc($x, $y + $s - $d, $d, $d, 90, 90)
    $gp.CloseFigure()
    $st = $c.G.Save()
    $c.G.SetClip($gp)
    $cgImg = New-Object System.Drawing.Bitmap("$rawCGs\$srcFile")
    $c.G.DrawImage($cgImg, [System.Drawing.RectangleF]::new($x, $y, $s, $s))
    $cgImg.Dispose()
    $c.G.Restore($st)
    $c.G.DrawPath($pen, $gp)
    $gp.Dispose()

    # Right narrative card
    Draw-RoundedRect $c.G $pen $cardBg 928 104 628 856 24
    Draw-RoundedRect $c.G $null $bOrange 968 148 188 32 16
    $c.G.DrawString($cgTag, $fTag, $bWhite, 984, 153)
    $c.G.DrawString($cgTitle, $fH, $bInk, 968, 202)
    $c.G.DrawString($cgStory, $fB, $bMuted, [System.Drawing.RectangleF]::new(968, 266, 548, 660))
    Save-Jpeg $c.Bmp "$outDir\$outFile"
    $pen.Dispose(); $cardBg.Dispose(); $bInk.Dispose(); $bOrange.Dispose(); $bMuted.Dispose(); $bWhite.Dispose(); $fTag.Dispose(); $fH.Dispose(); $fB.Dispose()
}

Build-CG-Plate "ENDING_08_与自己握手言和.png" "cg-ending-08.jpg" "ENDING-08 · 真结局" "与自己握手言和" "冷压水彩绘本底片 · 伞下抱住十岁的自己与淋雨少年" "【剧情节点】
十岁躲在门后的你、十六岁攥紧拳头的你、二十五岁眼神疲惫的你，终于在同一场雨里站在一起。

【构图设计】
沿用贯穿整部游戏的「红围巾」与「雨伞」双视觉锚点，在拱廊倒影与细雨光线交织中，将双分支选项收敛为抱住过去与替少年撑伞的和解瞬间。"

Build-CG-Plate "ENDING_01_阿尔茨海默的橡皮擦.png" "cg-ending-01.jpg" "ENDING-01 · 亲情守望" "阿尔茨海默的橡皮擦" "木马门牌与半融水果糖 · 具象记忆退潮后的笨拙爱意" "【剧情节点】
他忘记了全世界，却把褪色的木马门牌紧攥在布满褶皱的掌心里，突然喊出你十岁时的小名，递出一颗融了一半的水果糖。

【构图设计】
前景沧桑双手与暖橘灯光形成高情感对比，以旧漆木牌作为整章时代信物的视觉收束。"

Build-CG-Plate "ENDING_05_单边声道的合唱.png" "cg-ending-05.jpg" "ENDING-05 · 青春共鸣" "单边声道的合唱" "一根打结的胶皮耳机线与积水银杏倒影" "【剧情节点】
哪怕只剩一边有声音，把左耳塞递给身旁的人，在放晴后的积水倒影里同时哼出跑调的那一句。

【构图设计】
以红黄双色围巾与一条连接两人的耳机线划分画面动势，与时代信物「断了又接上的耳机」构成跨章节呼应。"

# Key Art pure cover without stage UI clutter
$c = New-Canvas 1600 1000 "#F5EFE3"
$ka = New-Object System.Drawing.Bitmap("$artPack\05_KeyArt\STORY_01_主视觉_没有存档点的第一页_纯背景.png")
$c.G.DrawImage($ka, [System.Drawing.RectangleF]::new(0, 0, 1600, 1000))
$ka.Dispose()
Save-Jpeg $c.Bmp "$outDir\keyart-cover.jpg"

Write-Host "ALL 10 PLATES + KEYART COVER GENERATED SUCCESSFULLY"
Get-ChildItem $outDir -Filter "*.jpg" | Where-Object { $_.Name -match "^(monster-|char-|cards-|relics-|cg-|keyart-)" } | Select-Object Name, Length
