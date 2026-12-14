## tokenizes: tokens

```
enter:paragraph[0,9] enter:chunk-text[0,8] enter:html-text[0,3] exit:html-text[0,3] enter:data[3,4] exit:data[3,4] enter:html-text[4,8] exit:html-text[4,8] exit:chunk-text[0,8] exit:paragraph[0,9] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:paragraph[10,37] enter:chunk-text[10,36] enter:html-text[10,31] exit:html-text[10,31] enter:data[31,32] exit:data[31,32] enter:html-text[32,36] exit:html-text[32,36] exit:chunk-text[10,36] exit:paragraph[10,37] enter:line-ending-blank[37,38] exit:line-ending-blank[37,38] enter:paragraph[38,65] enter:chunk-text[38,64] enter:html-text[38,59] exit:html-text[38,59] enter:data[59,60] exit:data[59,60] enter:html-text[60,64] exit:html-text[60,64] exit:chunk-text[38,64] exit:paragraph[38,65] enter:line-ending-blank[65,66] exit:line-ending-blank[65,66] enter:paragraph[66,94] enter:chunk-text[66,93] enter:data[66,93] exit:data[66,93] exit:chunk-text[66,93] exit:paragraph[66,94] enter:line-ending-blank[94,95] exit:line-ending-blank[94,95] enter:paragraph[95,112] enter:chunk-text[95,111] enter:data[95,102] exit:data[95,102] enter:html-text[102,105] exit:html-text[102,105] enter:data[105,111] exit:data[105,111] exit:chunk-text[95,111] exit:paragraph[95,112] enter:line-ending-blank[112,113] exit:line-ending-blank[112,113] enter:html-flow[113,149] exit:html-flow[113,149] enter:line-ending-blank[149,150] exit:line-ending-blank[149,150] enter:html-flow[150,163] exit:html-flow[150,163] enter:line-ending-blank[163,164] exit:line-ending-blank[163,164] enter:paragraph[164,171] enter:chunk-text[164,170] enter:data[164,170] exit:data[164,170] exit:chunk-text[164,170] exit:paragraph[164,171] enter:html-flow[171,184] exit:html-flow[171,184] enter:line-ending-blank[184,185] exit:line-ending-blank[184,185] enter:paragraph[185,214] enter:chunk-text[185,213] enter:data[185,213] exit:data[185,213] exit:chunk-text[185,213] exit:paragraph[185,214] enter:line-ending-blank[214,215] exit:line-ending-blank[214,215] enter:paragraph[215,236] enter:chunk-text[215,235] enter:data[215,222] exit:data[215,222] enter:html-text[222,229] exit:html-text[222,229] enter:data[229,235] exit:data[229,235] exit:chunk-text[215,235] exit:paragraph[215,236] enter:line-ending-blank[236,237] exit:line-ending-blank[236,237] enter:list-unordered[237,261] enter:list-item[237,261] enter:list-item-prefix[237,238] enter:list-item-marker[237,238] exit:list-item-marker[237,238] exit:list-item-prefix[237,238] enter:chunk-text[239,245] enter:data[239,245] exit:data[239,245] exit:chunk-text[239,245] enter:chunk-text[248,254] enter:html-text[248,254] exit:html-text[248,254] exit:chunk-text[248,254] enter:chunk-text[255,260] enter:data[255,260] exit:data[255,260] exit:chunk-text[255,260] exit:list-item[237,261] exit:list-unordered[237,261] enter:line-ending-blank[261,262] exit:line-ending-blank[261,262] enter:block-quote[262,288] enter:block-quote-prefix[262,264] exit:block-quote-prefix[262,264] enter:chunk-text[264,270] enter:data[264,270] exit:data[264,270] exit:chunk-text[264,270] enter:block-quote-prefix[271,273] exit:block-quote-prefix[271,273] enter:chunk-text[273,279] enter:html-text[273,279] exit:html-text[273,279] exit:chunk-text[273,279] enter:block-quote-prefix[280,282] exit:block-quote-prefix[280,282] enter:chunk-text[282,287] enter:data[282,287] exit:data[282,287] exit:chunk-text[282,287] exit:block-quote[262,288] enter:line-ending-blank[288,289] exit:line-ending-blank[288,289] enter:thematic-break[289,293] exit:thematic-break[289,293] enter:line-ending-blank[293,294] exit:line-ending-blank[293,294] enter:block-quote[294,303] enter:block-quote-prefix[294,296] exit:block-quote-prefix[294,296] enter:chunk-text[296,302] enter:data[296,302] exit:data[296,302] exit:chunk-text[296,302] exit:block-quote[294,303] enter:paragraph[303,309] enter:chunk-text[303,308] enter:data[303,308] exit:data[303,308] exit:chunk-text[303,308] exit:paragraph[303,309] enter:line-ending-blank[309,310] exit:line-ending-blank[309,310] enter:thematic-break[310,314] exit:thematic-break[310,314] enter:line-ending-blank[314,315] exit:line-ending-blank[314,315] enter:block-quote[315,333] enter:block-quote-prefix[315,317] exit:block-quote-prefix[315,317] enter:chunk-text[317,323] enter:data[317,323] exit:data[317,323] exit:chunk-text[317,323] enter:block-quote-prefix[324,326] exit:block-quote-prefix[324,326] enter:chunk-text[326,332] enter:html-text[326,332] exit:html-text[326,332] exit:chunk-text[326,332] exit:block-quote[315,333] enter:paragraph[333,339] enter:chunk-text[333,338] enter:data[333,338] exit:data[333,338] exit:chunk-text[333,338] exit:paragraph[333,339] enter:line-ending-blank[339,340] exit:line-ending-blank[339,340] enter:paragraph[340,364] enter:chunk-text[340,363] enter:data[340,347] exit:data[340,347] enter:html-text[347,363] exit:html-text[347,363] exit:chunk-text[340,363] exit:paragraph[340,364] enter:line-ending-blank[364,365] exit:line-ending-blank[364,365] enter:html-flow[365,390] exit:html-flow[365,390] end=390
```

## parses: tree

```
Root[0,390]
  children[0]: Paragraph[0,9]
    children[0]: Html[0,3] value="<a>"
    children[1]: Text[3,4] value="x"
    children[2]: Html[4,8] value="</a>"
  children[1]: Paragraph[10,37]
    children[0]: Html[10,31] value="<a title=\"one > two\">"
    children[1]: Text[31,32] value="x"
    children[2]: Html[32,36] value="</a>"
  children[2]: Paragraph[38,65]
    children[0]: Html[38,59] value="<a title='one > two'>"
    children[1]: Text[59,60] value="x"
    children[2]: Html[60,64] value="</a>"
  children[3]: Paragraph[66,94]
    children[0]: Text[66,72] value="before"
    children[1]: Text[72,73] value="\n"
    children[2]: Text[73,93] value="<a title=\"unfinished"
  children[4]: Paragraph[95,112]
    children[0]: Text[95,101] value="before"
    children[1]: Text[101,102] value="\n"
    children[2]: Html[102,105] value="<a>"
    children[3]: Text[105,106] value="\n"
    children[4]: Text[106,111] value="after"
  children[5]: Html[113,149] value="<a href=\"one > two\">\nraw block\n</a>\n"
  children[6]: Html[150,163] value="<div>x</div>\n"
  children[7]: Paragraph[164,171]
    children: Text[164,170] value="before"
  children[8]: Html[171,184] value="<div>x</div>\n"
  children[9]: Paragraph[185,214]
    children[0]: Text[185,191] value="before"
    children[1]: Text[191,192] value="\n"
    children[2]: Text[192,207] value="<span invalid=>"
    children[3]: Text[207,208] value="\n"
    children[4]: Text[208,213] value="after"
  children[10]: Paragraph[215,236]
    children[0]: Text[215,221] value="before"
    children[1]: Text[221,222] value="\n"
    children[2]: Html[222,229] value="</span>"
    children[3]: Text[229,230] value="\n"
    children[4]: Text[230,235] value="after"
  children[11]: List[237,261]
    children: ListItem[237,261]
      children: Paragraph[239,261]
        children[0]: Text[239,245] value="before"
        children[1]: Text[245,246] value="\n"
        children[2]: Html[248,254] value="<span>"
        children[3]: Text[254,255] value="\n"
        children[4]: Text[255,260] value="after"
  children[12]: Blockquote[262,288]
    children: Paragraph[264,288]
      children[0]: Text[264,270] value="before"
      children[1]: Text[270,271] value="\n"
      children[2]: Html[273,279] value="<span>"
      children[3]: Text[279,280] value="\n"
      children[4]: Text[282,287] value="after"
  children[13]: ThematicBreak[289,293]
  children[14]: Blockquote[294,303]
    children: Html[296,303] value="<span>\n"
  children[15]: Paragraph[303,309]
    children: Text[303,308] value="after"
  children[16]: ThematicBreak[310,314]
  children[17]: Blockquote[315,339]
    children: Paragraph[317,339]
      children[0]: Text[317,323] value="before"
      children[1]: Text[323,324] value="\n"
      children[2]: Html[326,332] value="<span>"
      children[3]: Text[332,333] value="\n"
      children[4]: Text[333,338] value="after"
  children[18]: Paragraph[340,364]
    children[0]: Text[340,346] value="before"
    children[1]: Text[346,347] value="\n"
    children[2]: Html[347,363] value="<a href=one two>"
  children[19]: Html[365,390] value="<script>\nrun()\n</script>\n"
```

## prints {"mode":"beautify"}: code

```
<a>x</a>

<a title="one > two">x</a>

<a title='one > two'>x</a>

before
<a title="unfinished

before
<a>
after

<a href="one > two">
raw block
</a>

<div>x</div>

before

<div>x</div>

before
<span invalid=>
after

before
</span>
after

- before
  <span>
  after

> before
> <span>
> after

***

> <span>

after

***

> before
> <span>
> after

before
<a href=one two>

<script>
run()
</script>

```

## prints {"mode":"copy"}: code

```
<a>x</a>

<a title="one > two">x</a>

<a title='one > two'>x</a>

before
<a title="unfinished

before
<a>
after

<a href="one > two">
raw block
</a>

<div>x</div>

before
<div>x</div>

before
<span invalid=>
after

before
</span>
after

- before
  <span>
after

> before
> <span>
> after

---

> <span>
after

---

> before
> <span>
after

before
<a href=one two>

<script>
run()
</script>

```
