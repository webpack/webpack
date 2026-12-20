## tokenizes: tokens

```
open[0,7|1,6] text[7,10] open[10,17|11,16] text[17,22] open[22,26|23,25] text[26,33] open[33,37|34,36] text[37,38] close[38,43|40,42] text[43,50] open[50,54|51,53] text[54,55] close[55,60|57,59] text[60,67] open[67,71|68,70] text[71,72] close[72,77|74,76] text[77,82] close[82,87|84,86] text[87,90] close[90,98|92,97] text[98,99] close[99,107|101,106] text[107,109] open[109,116|110,115] open[116,123|117,122] open[123,127|124,126] open[127,131|128,130] text[131,132] close[132,137|134,136] open[137,141|138,140] text[141,142] close[142,147|144,146] open[147,151|148,150] text[151,152] close[152,157|154,156] close[157,162|159,161] close[162,170|164,169] close[170,178|172,177] text[178,180] open[180,187|181,186] text[187,188] open[188,195|189,194] text[195,196] open[196,200|197,199] text[200,201] open[201,205|202,204] text[205,208] close[208,213|210,212] text[213,214] open[214,218|215,217] text[218,221] close[221,226|223,225] text[226,227] open[227,231|228,230] text[231,234] close[234,239|236,238] text[239,240] close[240,245|242,244] text[245,246] close[246,254|248,253] text[254,255] close[255,263|257,262] text[263,265] open[265,272|266,271] text[272,275] open[275,282|276,281] text[282,287] open[287,291|288,290] text[291,296] close[296,301|298,300] text[301,304] close[304,312|306,311] text[312,313] close[313,321|315,320] text[321,322] end=322
```

## parses: tree

```
Document[0,322]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,107] name="table" name[1,6] content[7,99] startTag[0,7] endTag[99,107]
        childNodes[0]: Text[7,10] value="\n  "
        childNodes[1]: Element[10,90] name="thead" name[11,16] content[17,90] startTag[10,17]
          childNodes[0]: Text[17,22] value="\n    "
          childNodes[1]: Element[22,82] name="tr" name[23,25] content[26,82] startTag[22,26]
            childNodes[0]: Text[26,33] value="\n      "
            childNodes[1]: Element[33,43] name="th" name[34,36] content[37,38] startTag[33,37] endTag[38,43]
              childNodes: Text[37,38] value="A"
            childNodes[2]: Text[43,50] value="\n      "
            childNodes[3]: Element[50,60] name="th" name[51,53] content[54,55] startTag[50,54] endTag[55,60]
              childNodes: Text[54,55] value="B"
            childNodes[4]: Text[60,67] value="\n      "
            childNodes[5]: Element[67,77] name="th" name[68,70] content[71,72] startTag[67,71] endTag[72,77]
              childNodes: Text[71,72] value="C"
            childNodes[6]: Text[77,82] value="\n    "
          childNodes[2]: Text[87,90] value="\n  "
        childNodes[2]: Text[98,99] value="\n"
      childNodes[1]: Text[107,109] value="\n\n"
      childNodes[2]: Element[109,178] name="table" name[110,115] content[116,170] startTag[109,116] endTag[170,178]
        childNodes: Element[116,162] name="thead" name[117,122] content[123,162] startTag[116,123]
          childNodes: Element[123,157] name="tr" name[124,126] content[127,157] startTag[123,127]
            childNodes[0]: Element[127,137] name="th" name[128,130] content[131,132] startTag[127,131] endTag[132,137]
              childNodes: Text[131,132] value="A"
            childNodes[1]: Element[137,147] name="th" name[138,140] content[141,142] startTag[137,141] endTag[142,147]
              childNodes: Text[141,142] value="B"
            childNodes[2]: Element[147,157] name="th" name[148,150] content[151,152] startTag[147,151] endTag[152,157]
              childNodes: Text[151,152] value="C"
      childNodes[3]: Text[178,180] value="\n\n"
      childNodes[4]: Element[180,263] name="table" name[181,186] content[187,255] startTag[180,187] endTag[255,263]
        childNodes[0]: Text[187,188] value=" "
        childNodes[1]: Element[188,246] name="thead" name[189,194] content[195,246] startTag[188,195]
          childNodes[0]: Text[195,196] value=" "
          childNodes[1]: Element[196,240] name="tr" name[197,199] content[200,240] startTag[196,200]
            childNodes[0]: Text[200,201] value=" "
            childNodes[1]: Element[201,213] name="th" name[202,204] content[205,208] startTag[201,205] endTag[208,213]
              childNodes: Text[205,208] value=" A "
            childNodes[2]: Text[213,214] value=" "
            childNodes[3]: Element[214,226] name="th" name[215,217] content[218,221] startTag[214,218] endTag[221,226]
              childNodes: Text[218,221] value=" B "
            childNodes[4]: Text[226,227] value=" "
            childNodes[5]: Element[227,239] name="th" name[228,230] content[231,234] startTag[227,231] endTag[234,239]
              childNodes: Text[231,234] value=" C "
            childNodes[6]: Text[239,240] value=" "
          childNodes[2]: Text[245,246] value=" "
        childNodes[2]: Text[254,255] value=" "
      childNodes[5]: Text[263,265] value="\n\n"
      childNodes[6]: Element[265,321] name="table" name[266,271] content[272,313] startTag[265,272] endTag[313,321]
        childNodes[0]: Text[272,275] value="\n  "
        childNodes[1]: Element[275,304] name="thead" name[276,281] content[282,304] startTag[275,282]
          childNodes[0]: Text[282,287] value="\n    "
          childNodes[1]: Element[287,296] name="tr" name[288,290] content[291,296] startTag[287,291]
            childNodes: Text[291,296] value="\n    "
          childNodes[2]: Text[301,304] value="\n  "
        childNodes[2]: Text[312,313] value="\n"
      childNodes[7]: Text[321,322] value="\n"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<table>
  <thead>
    <tr>
      <th>A</th>
      <th>B</th>
      <th>C</th>
    </tr>
  </thead>
</table>

<table><thead><tr><th>A</th><th>B</th><th>C</th></tr></thead></table>

<table> <thead> <tr> <th> A </th> <th> B </th> <th> C </th> </tr> </thead> </table>

<table>
  <thead>
    <tr>
    </tr>
  </thead>
</table>

```

## prints {"mode":"minify"}: code

```
<table>
  <thead>
    <tr>
      <th>A</th>
      <th>B</th>
      <th>C</th>
    </tr>
  </thead>
</table>

<table><thead><tr><th>A<th>B<th>C</thead></table>

<table> <thead> <tr> <th> A </th> <th> B </th> <th> C </th> </tr> </thead> </table>

<table>
  <thead>
    <tr>
    </tr>
  </thead>
</table>

```
