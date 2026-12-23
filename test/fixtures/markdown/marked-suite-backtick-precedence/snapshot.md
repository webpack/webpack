## tokenizes: tokens

```
enter:paragraph[0,49] enter:chunk-text[0,48] enter:data[0,44] exit:data[0,44] enter:code-text[44,48] enter:code-text-sequence[44,45] exit:code-text-sequence[44,45] enter:code-text-data[45,47] exit:code-text-data[45,47] enter:code-text-sequence[47,48] exit:code-text-sequence[47,48] exit:code-text[44,48] exit:chunk-text[0,48] exit:paragraph[0,49] enter:line-ending-blank[49,50] exit:line-ending-blank[49,50] enter:paragraph[50,101] enter:chunk-text[50,100] enter:data[50,94] exit:data[50,94] enter:code-text[94,100] enter:code-text-sequence[94,96] exit:code-text-sequence[94,96] enter:code-text-data[96,98] exit:code-text-data[96,98] enter:code-text-sequence[98,100] exit:code-text-sequence[98,100] exit:code-text[94,100] exit:chunk-text[50,100] exit:paragraph[50,101] enter:line-ending-blank[101,102] exit:line-ending-blank[101,102] enter:paragraph[102,155] enter:chunk-text[102,154] enter:data[102,146] exit:data[102,146] enter:code-text[146,154] enter:code-text-sequence[146,149] exit:code-text-sequence[146,149] enter:code-text-data[149,151] exit:code-text-data[149,151] enter:code-text-sequence[151,154] exit:code-text-sequence[151,154] exit:code-text[146,154] exit:chunk-text[102,154] exit:paragraph[102,155] enter:line-ending-blank[155,156] exit:line-ending-blank[155,156] enter:paragraph[156,211] enter:chunk-text[156,210] enter:data[156,200] exit:data[156,200] enter:code-text[200,210] enter:code-text-sequence[200,204] exit:code-text-sequence[200,204] enter:code-text-data[204,206] exit:code-text-data[204,206] enter:code-text-sequence[206,210] exit:code-text-sequence[206,210] exit:code-text[200,210] exit:chunk-text[156,210] exit:paragraph[156,211] enter:line-ending-blank[211,212] exit:line-ending-blank[211,212] enter:paragraph[212,262] enter:chunk-text[212,261] enter:strong[212,235] enter:attention-sequence[212,214] exit:attention-sequence[212,214] enter:chunk-text[214,233] enter:data[214,233] exit:data[214,233] exit:chunk-text[214,233] enter:attention-sequence[233,235] exit:attention-sequence[233,235] exit:strong[212,235] enter:data[235,240] exit:data[235,240] enter:code-text[240,261] enter:code-text-sequence[240,241] exit:code-text-sequence[240,241] enter:code-text-data[241,260] exit:code-text-data[241,260] enter:code-text-sequence[260,261] exit:code-text-sequence[260,261] exit:code-text[240,261] exit:chunk-text[212,261] exit:paragraph[212,262] enter:line-ending-blank[262,263] exit:line-ending-blank[262,263] enter:paragraph[263,291] enter:chunk-text[263,290] enter:strong[263,290] enter:attention-sequence[263,265] exit:attention-sequence[263,265] enter:chunk-text[265,288] enter:data[265,271] exit:data[265,271] enter:code-text[271,284] enter:code-text-sequence[271,272] exit:code-text-sequence[271,272] enter:code-text-data[272,283] exit:code-text-data[272,283] enter:code-text-sequence[283,284] exit:code-text-sequence[283,284] exit:code-text[271,284] enter:data[284,288] exit:data[284,288] exit:chunk-text[265,288] enter:attention-sequence[288,290] exit:attention-sequence[288,290] exit:strong[263,290] exit:chunk-text[263,290] exit:paragraph[263,291] enter:line-ending-blank[291,292] exit:line-ending-blank[291,292] enter:paragraph[292,320] enter:chunk-text[292,319] enter:strong[292,318] enter:attention-sequence[292,294] exit:attention-sequence[292,294] enter:chunk-text[294,316] enter:data[294,314] exit:data[294,314] enter:data[314,316] exit:data[314,316] exit:chunk-text[294,316] enter:attention-sequence[316,318] exit:attention-sequence[316,318] exit:strong[292,318] enter:data[318,319] exit:data[318,319] exit:chunk-text[292,319] exit:paragraph[292,320] enter:line-ending-blank[320,321] exit:line-ending-blank[320,321] enter:paragraph[321,349] enter:chunk-text[321,348] enter:strong[321,346] enter:attention-sequence[321,323] exit:attention-sequence[321,323] enter:chunk-text[323,344] enter:data[323,343] exit:data[323,343] enter:data[343,344] exit:data[343,344] exit:chunk-text[323,344] enter:attention-sequence[344,346] exit:attention-sequence[344,346] exit:strong[321,346] enter:data[346,348] exit:data[346,348] exit:chunk-text[321,348] exit:paragraph[321,349] enter:line-ending-blank[349,350] exit:line-ending-blank[349,350] enter:paragraph[350,380] enter:chunk-text[350,379] enter:strong[350,379] enter:attention-sequence[350,352] exit:attention-sequence[350,352] enter:chunk-text[352,377] enter:data[352,358] exit:data[352,358] enter:code-text[358,373] enter:code-text-sequence[358,360] exit:code-text-sequence[358,360] enter:code-text-data[360,371] exit:code-text-data[360,371] enter:code-text-sequence[371,373] exit:code-text-sequence[371,373] exit:code-text[358,373] enter:data[373,377] exit:data[373,377] exit:chunk-text[352,377] enter:attention-sequence[377,379] exit:attention-sequence[377,379] exit:strong[350,379] exit:chunk-text[350,379] exit:paragraph[350,380] end=380
```

## parses: tree

```
Root[0,380]
  children[0]: Paragraph[0,49]
    children[0]: Text[0,44] value="**You might think this should be bold, but: "
    children[1]: InlineCode[44,48] value="**"
  children[1]: Paragraph[50,101]
    children[0]: Text[50,94] value="**You might think this should be bold, but: "
    children[1]: InlineCode[94,100] value="**"
  children[2]: Paragraph[102,155]
    children[0]: Text[102,146] value="**You might think this should be bold, but: "
    children[1]: InlineCode[146,154] value="**"
  children[3]: Paragraph[156,211]
    children[0]: Text[156,200] value="**You might think this should be bold, but: "
    children[1]: InlineCode[200,210] value="**"
  children[4]: Paragraph[212,262]
    children[0]: Strong[212,235]
      children: Text[214,233] value="This should be bold"
    children[1]: Text[235,240] value=" and "
    children[2]: InlineCode[240,261] value="this should be code"
  children[5]: Paragraph[263,291]
    children: Strong[263,290]
      children[0]: Text[265,271] value="start "
      children[1]: InlineCode[271,284] value="contains **"
      children[2]: Text[284,288] value=" end"
  children[6]: Paragraph[292,320]
    children[0]: Strong[292,318]
      children[0]: Text[294,314] value="This should be bold "
      children[1]: Text[314,316] value="``"
    children[1]: Text[318,319] value="`"
  children[7]: Paragraph[321,349]
    children[0]: Strong[321,346]
      children[0]: Text[323,343] value="This should be bold "
      children[1]: Text[343,344] value="`"
    children[1]: Text[346,348] value="``"
  children[8]: Paragraph[350,380]
    children: Strong[350,379]
      children[0]: Text[352,358] value="start "
      children[1]: InlineCode[358,373] value="contains **"
      children[2]: Text[373,377] value=" end"
```

## prints {"mode":"beautify"}: code

```
**You might think this should be bold, but: `**`

**You might think this should be bold, but: `**`

**You might think this should be bold, but: `**`

**You might think this should be bold, but: `**`

**This should be bold** and `this should be code`

**start `contains **` end**

**This should be bold ``**`

**This should be bold `**``

**start `contains **` end**
```

## prints {"mode":"copy"}: code

`````
**You might think this should be bold, but: `**`

**You might think this should be bold, but: ``**``

**You might think this should be bold, but: ```**```

**You might think this should be bold, but: ````**````

**This should be bold** and `this should be code`

**start `contains **` end**

**This should be bold ``**`

**This should be bold `**``

**start ``contains **`` end**

`````
