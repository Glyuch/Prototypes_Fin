#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Сборка презентации роадмапа ФинПодушки со скринами прототипа."""
import os
from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR

SHOTS = os.path.join(os.path.dirname(__file__), "prototype", "shots")

INK   = RGBColor(0x1f, 0x24, 0x2e)
SUB   = RGBColor(0x6c, 0x6d, 0x78)
GREEN = RGBColor(0x3a, 0x9e, 0x4a)
RED   = RGBColor(0xEB, 0x00, 0x29)
BLUE  = RGBColor(0x2f, 0x5b, 0xff)
GOLD  = RGBColor(0xB8, 0x86, 0x0B)
LIGHT = RGBColor(0xf3, 0xf4, 0xf6)
CARD  = RGBColor(0xff, 0xff, 0xff)
LINE  = RGBColor(0xe3, 0xe7, 0xec)
WHITE = RGBColor(0xff, 0xff, 0xff)
GREENBG = RGBColor(0xe9, 0xf6, 0xec)
GOLDBG  = RGBColor(0xff, 0xf8, 0xe8)

prs = Presentation()
prs.slide_width  = Inches(13.333)
prs.slide_height = Inches(7.5)
BLANK = prs.slide_layouts[6]
SW, SH = prs.slide_width, prs.slide_height
PHONE_RATIO = 852.0 / 430.0  # h/w

def slide():
    return prs.slides.add_slide(BLANK)

def bg(s, color=WHITE):
    s.background.fill.solid()
    s.background.fill.fore_color.rgb = color

def rect(s, l, t, w, h, fill=None, line=None, line_w=1.0, radius=False):
    from pptx.enum.shapes import MSO_SHAPE
    shp = s.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE if radius else MSO_SHAPE.RECTANGLE,
                             Inches(l), Inches(t), Inches(w), Inches(h))
    if fill is None:
        shp.fill.background()
    else:
        shp.fill.solid(); shp.fill.fore_color.rgb = fill
    if line is None:
        shp.line.fill.background()
    else:
        shp.line.color.rgb = line; shp.line.width = Pt(line_w)
    shp.shadow.inherit = False
    return shp

def text(s, l, t, w, h, runs, align=PP_ALIGN.LEFT, anchor=MSO_ANCHOR.TOP, sp_after=6):
    """runs: list of paragraphs; each para = list of (txt, size, bold, color)."""
    tb = s.shapes.add_textbox(Inches(l), Inches(t), Inches(w), Inches(h))
    tf = tb.text_frame; tf.word_wrap = True
    tf.vertical_anchor = anchor
    for i, para in enumerate(runs):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.alignment = align
        p.space_after = Pt(sp_after); p.space_before = Pt(0)
        if isinstance(para, tuple):
            para = [para]
        for (txt, size, bold, color) in para:
            r = p.add_run(); r.text = txt
            r.font.size = Pt(size); r.font.bold = bold
            r.font.color.rgb = color; r.font.name = "Arial"
    return tb

def phone(s, path, left, top, height):
    if not os.path.exists(path):
        return None
    w = height / PHONE_RATIO
    pic = s.shapes.add_picture(path, Inches(left), Inches(top), height=Inches(height))
    return pic

def sidebar(s, label):
    rect(s, 0, 0, 0.28, 7.5, fill=RED)

# ---------------- Slide 1: Title ----------------
s = slide(); bg(s, WHITE); sidebar(s, "")
rect(s, 0.7, 0.9, 0.5, 0.5, fill=RED, radius=True)
text(s, 0.62, 0.95, 1.2, 0.5, [[("ФУ", 16, True, WHITE)]], align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE)
text(s, 0.7, 1.9, 7.5, 1.4, [[("ФинПодушка", 50, True, INK)]])
text(s, 0.7, 3.0, 7.6, 1.6, [
    [("Роадмап развития: вовлечение и удержание", 24, True, INK)],
    [("Демо-счёт  →  Челленджи  →  Постоянная геймификация", 17, False, GREEN)],
], sp_after=10)
text(s, 0.7, 4.5, 7.5, 0.6, [[("Q3 2026  ·  клиентский путь и расходы на стимулирование спроса", 15, False, SUB)]])
phone(s, os.path.join(SHOTS, "s1.png"), left=9.1, top=0.55, height=6.4)

# ---------------- Slide 2: Overview ----------------
s = slide(); bg(s, LIGHT); sidebar(s, "")
text(s, 0.7, 0.5, 12, 0.8, [[("Клиентский путь: от первого пополнения до привычки", 28, True, INK)]])
cards = [
    ("1 · Демо-счёт", "Активация", "Показываем доход на виртуальных 100 000 ₽ и ведём к первому пополнению.", GREEN),
    ("2 · Челлендж", "Удержание", "Надбавка к ставке за регулярные ежемесячные пополнения.", BLUE),
    ("3 · Серия", "Привычка", "Стрик-календарь, уровни и постоянная геймификация.", GOLD),
]
cw, gap, x0, y0, ch = 3.85, 0.35, 0.7, 1.7, 3.4
for i, (h1, h2, body, col) in enumerate(cards):
    x = x0 + i*(cw+gap)
    rect(s, x, y0, cw, ch, fill=CARD, line=LINE, line_w=1, radius=True)
    rect(s, x, y0, cw, 0.12, fill=col)
    text(s, x+0.3, y0+0.35, cw-0.6, 0.6, [[(h1, 22, True, INK)]])
    text(s, x+0.3, y0+1.0, cw-0.6, 0.5, [[(h2.upper(), 13, True, col)]])
    text(s, x+0.3, y0+1.55, cw-0.6, 1.6, [[(body, 15, False, SUB)]])
text(s, 0.7, 5.5, 12, 0.8, [[("Один слот на детальной странице эволюционирует: демо → челлендж → серия.", 15, True, INK)]])

# ---------------- Slide 3: Roadmap ----------------
s = slide(); bg(s, WHITE); sidebar(s, "")
text(s, 0.7, 0.5, 12, 0.8, [[("Роадмап Q3 2026", 28, True, INK)]])
miles = [
    ("Июль 2026", "Демо-счёт внутри продукта", "Демо переносится внутрь открытой подушки. Активация первого пополнения.", GREEN),
    ("Конец Q3", "Челленджи за регулярные пополнения", "Надбавка к доходности за серию. Бонус до 500 ₽ за 2 месяца.", BLUE),
    ("Конец Q3", "Постоянная геймификация", "Стрик-календарь, уровни, СУПЕР-месяцы. Награды — в рамках экономики.", GOLD),
]
ly = 1.9
rect(s, 1.0, ly+0.18, 11.3, 0.04, fill=LINE)
for i, (date, title, body, col) in enumerate(miles):
    x = 1.0 + i*3.85
    rect(s, x, ly, 0.34, 0.34, fill=col, radius=True)
    text(s, x-0.1, ly+0.5, 3.7, 0.5, [[(date, 16, True, col)]])
    text(s, x-0.1, ly+1.05, 3.7, 0.8, [[(title, 17, True, INK)]])
    text(s, x-0.1, ly+2.0, 3.7, 1.6, [[(body, 13.5, False, SUB)]])
text(s, 0.7, 6.4, 12, 0.6, [[("Каждый этап переиспользует данные предыдущего: месячная серия трекается с челленджа и работает в геймификации.", 13, False, SUB)]])

# ---------------- Step slides helper ----------------
def step_slide(num, title, color, bullets, cost_title, cost_body, imgs):
    s = slide(); bg(s, LIGHT); sidebar(s, "")
    rect(s, 0.7, 0.5, 0.55, 0.55, fill=color, radius=True)
    text(s, 0.7, 0.52, 0.55, 0.55, [[(str(num), 24, True, WHITE)]], align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE)
    text(s, 1.45, 0.55, 8.0, 0.8, [[(title, 25, True, INK)]])
    # bullets
    paras = [[("•  ", 15, True, color), (b, 15, False, INK)] for b in bullets]
    text(s, 0.75, 1.7, 6.6, 3.2, paras, sp_after=10)
    # cost box
    rect(s, 0.75, 5.25, 6.5, 1.7, fill=CARD, line=color, line_w=1.5, radius=True)
    text(s, 1.0, 5.45, 6.0, 0.5, [[("💰 " + cost_title, 15, True, color)]])
    text(s, 1.0, 5.95, 6.0, 1.0, [[(cost_body, 14, False, INK)]])
    # phones
    x = 7.7
    for im in imgs:
        phone(s, os.path.join(SHOTS, im), left=x, top=0.7, height=6.1)
        x += 2.7
    return s

step_slide(1, "Демо-счёт внутри ФинПодушки", GREEN,
    ["Виртуальные 100 000 ₽ под 13% годовых, 14 дней — демо-доход ≈ 498 ₽.",
     "Опциональная активация (фича-флаг на стороне разработки).",
     "Цель — первое пополнение на 10 000 ₽ → 500 ₽ реальными.",
     "Три состояния: приглашение → запущен → завершён + дозапуск."],
    "Расход на клиента: ~500 ₽",
    "Разово, выплачивается только при конверсии в первое пополнение (≥10 000 ₽).",
    ["s1.png", "s2.png"])

step_slide(2, "Челлендж за регулярные пополнения", BLUE,
    ["Надбавка +3% к ставке за серию пополнений: 13% → 16% на реальные деньги.",
     "Бонус копится в «бонусной копилке», выплата в конце месяца при пополнении.",
     "Срыв серии — накопленный бонус теряется (механизм удержания).",
     "Потолок бонуса — 250 ₽/мес, до 500 ₽ за 2 месяца."],
    "Расход на клиента: до 500 ₽ за 2 месяца",
    "250 ₽/мес с потолком. Платим только при выполнении условия (пополнение в месяце).",
    ["s5.png", "s5b.png"])

step_slide(3, "Постоянная геймификация", GOLD,
    ["Одна месячная серия — каркас удержания (1 пополнение/мес держит серию).",
     "Все недели месяца закрыты → СУПЕР-месяц (×2 к прогрессу уровня).",
     "Уровни растут с длиной серии; срыв — заморозка на неделю, затем шаг вниз.",
     "Награды развязаны от стрика — состав определяется в экономике."],
    "Расход на клиента: в проработке",
    "Пилотный бюджет, ориентир ≤ 500 ₽ за полугодие активности (напр. Финуслуги+, периодические награды).",
    ["s7.png", "s6.png"])

# ---------------- Slide 7: Full journey ----------------
s = slide(); bg(s, WHITE); sidebar(s, "")
text(s, 0.7, 0.45, 12, 0.8, [[("Сквозной клиентский путь (кликабельный прототип)", 26, True, INK)]])
seq = ["s1.png", "s2.png", "s4.png", "s5.png", "s5b.png", "s7.png", "s6.png"]
n = len(seq); x0 = 0.55; th = 3.9; tw = th / PHONE_RATIO
total = n*tw; gap = (12.2 - total)/(n-1)
x = x0
for i, im in enumerate(seq):
    phone(s, os.path.join(SHOTS, im), left=x, top=1.5, height=th)
    x += tw + gap
text(s, 0.7, 5.7, 12, 1.2, [
    [("Демо (0 ₽) → пополнение 10 000 ₽ → +500 ₽ → челлендж надбавки → «месяц закрыт» → главная с серией → стрик-календарь.", 14, True, INK)],
    [("Ветки: «демо завершён + дозапуск», «срыв серии: заморозка → падение уровня».", 13, False, SUB)],
], sp_after=8)

# ---------------- Slide 8: Economics table ----------------
s = slide(); bg(s, LIGHT); sidebar(s, "")
text(s, 0.7, 0.5, 12, 0.8, [[("Расходы на стимулирование спроса — на клиента", 26, True, INK)]])
rows = [
    ("Этап", "Механика", "Расход на клиента", "Когда платим"),
    ("Демо-счёт", "Бонус из демо при первом пополнении", "~500 ₽ (разово)", "при пополнении ≥ 10 000 ₽"),
    ("Челлендж", "Надбавка +3%, потолок 250 ₽/мес", "до 500 ₽ (2 месяца)", "в конце месяца при пополнении"),
    ("Геймификация", "Награды за серию и уровни", "в проработке (≤ ~500 ₽/полугод.)", "по достижению вех"),
    ("ИТОГО ~2–3 мес", "Активация + удержание", "≈ 1 000 ₽ / активный клиент", "по вехам воронки"),
]
nr, nc = len(rows), 4
tbl_l, tbl_t, tbl_w, tbl_h = 0.7, 1.55, 11.9, 3.5
gtbl = s.shapes.add_table(nr, nc, Inches(tbl_l), Inches(tbl_t), Inches(tbl_w), Inches(tbl_h)).table
gtbl.columns[0].width = Inches(2.4)
gtbl.columns[1].width = Inches(4.3)
gtbl.columns[2].width = Inches(3.0)
gtbl.columns[3].width = Inches(2.2)
for ri, row in enumerate(rows):
    for ci, val in enumerate(row):
        c = gtbl.cell(ri, ci)
        c.text = val
        c.vertical_anchor = MSO_ANCHOR.MIDDLE
        c.margin_left = Inches(0.12); c.margin_right = Inches(0.08)
        c.margin_top = Inches(0.05); c.margin_bottom = Inches(0.05)
        p = c.text_frame.paragraphs[0]
        p.font.name = "Arial"
        if ri == 0:
            p.font.bold = True; p.font.size = Pt(13); p.font.color.rgb = WHITE
            c.fill.solid(); c.fill.fore_color.rgb = INK
        elif ri == nr-1:
            p.font.bold = True; p.font.size = Pt(13.5); p.font.color.rgb = INK
            c.fill.solid(); c.fill.fore_color.rgb = GREENBG
        else:
            p.font.size = Pt(13); p.font.color.rgb = INK
            c.fill.solid(); c.fill.fore_color.rgb = CARD
text(s, 0.7, 5.5, 11.9, 1.3, [
    [("Потолки и выплата по вехам = предсказуемый бюджет. ", 14, True, INK), ("Максимум получают только клиенты, прошедшие воронку (демо → 2 пополнения), а не весь привлечённый трафик.", 14, False, SUB)],
], sp_after=8)

# ---------------- Slide 9: For partners ----------------
s = slide(); bg(s, WHITE); sidebar(s, "")
text(s, 0.7, 0.5, 12, 0.8, [[("Что это даёт трафику — для партнёров", 26, True, INK)]])
bl = [
    "Понятная активация: демо + 500 ₽ за первое пополнение повышают конверсию лида в реальное пополнение.",
    "Надбавка к ставке удерживает клиента в первые 2–3 месяца — критичное окно оттока.",
    "Серия и геймификация формируют привычку пополнять → рост LTV и удержания.",
    "Прозрачный потолок расходов: ≈ 1 000 ₽ на активного клиента за первые 2–3 месяца, далее — в рамках экономики.",
]
paras = [[("✓  ", 16, True, GREEN), (b, 16, False, INK)] for b in bl]
text(s, 0.75, 1.7, 11.6, 4.0, paras, sp_after=14)
rect(s, 0.7, 6.05, 11.9, 0.9, fill=GREENBG, line=GREEN, line_w=1, radius=True)
text(s, 1.0, 6.2, 11.4, 0.6, [[("Кликабельный прототип всего пути доступен для демонстрации (светлая тема, реальный дизайн ФинПодушки).", 14, True, INK)]])

out = os.path.join(os.path.dirname(__file__), "ФинПодушка_роадмап_Q3-2026.pptx")
prs.save(out)
print("SAVED", out, os.path.getsize(out), "bytes")
