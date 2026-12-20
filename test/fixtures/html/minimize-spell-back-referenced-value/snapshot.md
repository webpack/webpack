## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] text[22,23] attr[29,33|34,42] attr[43,50|52,160|51,52|160,161]" open[23,162|24,28] text[162,163] close[163,170|165,169] text[170,171] open[171,177|172,176] text[177,178] attr[181,185|187,199|186,187|199,200]" open[178,201|179,180] text[201,202] close[202,206|204,205] text[206,207] attr[210,214|216,240|215,216|240,241]' open[207,242|208,209] text[242,243] close[243,247|245,246] text[247,248] attr[251,255|257,261|256,257|261,262]' open[248,263|249,250] text[263,264] close[264,268|266,267] text[268,269] attr[272,276|278,284|277,278|284,285]" open[269,286|270,271] text[286,287] close[287,291|289,290] text[291,292] attr[295,300|302,326|301,302|326,327]' open[292,328|293,294] text[328,329] close[329,333|331,332] text[333,334] attr[337,342|344,392|343,344|392,393]" open[334,394|335,336] text[394,395] close[395,399|397,398] text[399,400] attr[406,412|414,456|413,414|456,457]" open[400,458|401,405] attr[465,469|471,495|470,471|495,496]" open[458,497|459,464] attr[504,508|510,546|509,510|546,547]" open[497,548|498,503] close[548,555|550,554] text[555,556] close[556,563|558,562] text[563,564] close[564,571|566,570] text[571,572] end=572
```

## parses: tree

```
Document[0,572]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[16,163] name="head" name[17,21] content[22,163] startTag[16,22]
      childNodes[0]: Text[22,23] value="\n"
      childNodes[1]: Element[23,162] name="meta" selfClosing name[24,28] content[162,162] startTag[23,162]
        attributes[0]: Attribute[29,42] name="name" value="viewport" name[29,33] value[34,42]
        attributes[1]: Attribute[43,161] name="content" value="width=device-width" name[43,50] value[52,160]
      childNodes[2]: Text[162,163] value="\n"
    childNodes[1]: Text[170,171] value="\n"
    childNodes[2]: Element[171,572] name="body" name[172,176] content[177,572] startTag[171,177]
      childNodes[0]: Text[177,178] value="\n"
      childNodes[1]: Element[178,206] name="a" name[179,180] content[201,202] startTag[178,201] endTag[202,206]
        attributes: Attribute[181,200] name="href" value="/a" name[181,185] value[187,199]
        childNodes: Text[201,202] value="a"
      childNodes[2]: Text[206,207] value="\n"
      childNodes[3]: Element[207,247] name="a" name[208,209] content[242,243] startTag[207,242] endTag[243,247]
        attributes: Attribute[210,241] name="href" value=" /b " name[210,214] value[216,240]
        childNodes: Text[242,243] value="b"
      childNodes[4]: Text[247,248] value="\n"
      childNodes[5]: Element[248,268] name="a" name[249,250] content[263,264] startTag[248,263] endTag[264,268]
        attributes: Attribute[251,262] name="href" value=" /c " name[251,255] value[257,261]
        childNodes: Text[263,264] value="c"
      childNodes[6]: Text[268,269] value="\n"
      childNodes[7]: Element[269,291] name="a" name[270,271] content[286,287] startTag[269,286] endTag[287,291]
        attributes: Attribute[272,285] name="href" value=" &x&y " name[272,276] value[278,284]
        childNodes: Text[286,287] value="d"
      childNodes[8]: Text[291,292] value="\n"
      childNodes[9]: Element[292,333] name="a" name[293,294] content[328,329] startTag[292,328] endTag[329,333]
        attributes: Attribute[295,327] name="title" value="it's" name[295,300] value[302,326]
        childNodes: Text[328,329] value="e"
      childNodes[10]: Text[333,334] value="\n"
      childNodes[11]: Element[334,399] name="a" name[335,336] content[394,395] startTag[334,394] endTag[395,399]
        attributes: Attribute[337,393] name="title" value="say \"hi\"" name[337,342] value[344,392]
        childNodes: Text[394,395] value="f"
      childNodes[12]: Text[399,400] value="\n"
      childNodes[13]: Element[400,458] name="form" name[401,405] content[458,458] startTag[400,458]
        attributes: Attribute[406,457] name="action" value=" /post " name[406,412] value[414,456]
        childNodes[0]: Element[458,497] name="input" selfClosing name[459,464] content[497,497] startTag[458,497]
          attributes: Attribute[465,496] name="type" value="text" name[465,469] value[471,495]
        childNodes[1]: Element[497,548] name="input" selfClosing name[498,503] content[548,548] startTag[497,548]
          attributes: Attribute[504,547] name="type" value="SEARCH" name[504,508] value[510,546]
      childNodes[14]: Text[555,572] value="\n\n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<head>
<meta
    name="viewport"
    content="&#x77;&#x69;&#x64;&#x74;&#x68;&#x3d;&#x64;&#x65;&#x76;&#x69;&#x63;&#x65;&#x2d;&#x77;&#x69;&#x64;&#x74;&#x68;"
  />
</head>
<body>
<a href="&#x2f;&#x61;">a</a>
<a href="&#x20;&#x2f;&#x62;&#x20;">b</a>
<a href=" /c ">c</a>
<a href=" &x&y ">d</a>
<a title="&#x69;&#x74;&#x27;&#x73;">e</a>
<a title="&#x73;&#x61;&#x79;&#x20;&#x22;&#x68;&#x69;&#x22;">f</a>
<form action="&#x20;&#x2f;&#x70;&#x6f;&#x73;&#x74;&#x20;"
    ><input type="&#x74;&#x65;&#x78;&#x74;" /><input
      type="&#x53;&#x45;&#x41;&#x52;&#x43;&#x48;"
    /></form
  >


</body></html>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><meta name=viewport content="width=device-width"></head><body>
<a href=/a>a</a>
<a href=/b>b</a>
<a href=/c>c</a>
<a href=&x&y>d</a>
<a title="it's">e</a>
<a title='say "hi"'>f</a>
<form action=/post><input type=text><input type=search></form>


</body></html>
```

## prints {"mode":"minify","transforms":{"normalizeAttributeQuotes":false}}: code

```
<!doctype html><head><meta name=viewport content="width=device-width"></head><body>
<a href="/a">a</a>
<a href='/b'>b</a>
<a href='/c'>c</a>
<a href="&x&y">d</a>
<a title="it's">e</a>
<a title='say "hi"'>f</a>
<form action="/post"><input type="text"><input type="search"></form>


</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<head>
<meta name=viewport content="&#x77;&#x69;&#x64;&#x74;&#x68;&#x3d;&#x64;&#x65;&#x76;&#x69;&#x63;&#x65;&#x2d;&#x77;&#x69;&#x64;&#x74;&#x68;">
</head>
<body>
<a href="&#x2f;&#x61;">a</a>
<a href='&#x20;&#x2f;&#x62;&#x20;'>b</a>
<a href=' /c '>c</a>
<a href=" &x&y ">d</a>
<a title='&#x69;&#x74;&#x27;&#x73;'>e</a>
<a title="&#x73;&#x61;&#x79;&#x20;&#x22;&#x68;&#x69;&#x22;">f</a>
<form action="&#x20;&#x2f;&#x70;&#x6f;&#x73;&#x74;&#x20;"><input type="&#x74;&#x65;&#x78;&#x74;"><input type="&#x53;&#x45;&#x41;&#x52;&#x43;&#x48;"></form>
</body>
</html>

```
