## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] attr[22,26|28,30|27,28|30,31]" open[16,32|17,21] text[32,33] open[33,39|34,38] text[39,44] attr[50,57|59,64|58,59|64,65]" open[44,66|45,49] text[66,71] attr[77,81|83,91|82,83|91,92]" attr[93,100|102,139|101,102|139,140]" open[71,141|72,76] text[141,146] attr[152,162|164,179|163,164|179,180]" attr[181,188|190,197|189,190|197,198]" open[146,199|147,151] text[199,204] open[204,211|205,210] text[211,219] close[219,227|221,226] text[227,228] close[228,235|230,234] text[235,236] open[236,242|237,241] text[242,247] comment[247,265|251,262|247,251]<!-- text[265,270] open[270,274|271,273] text[274,285] close[285,290|287,289] text[290,291] close[291,298|293,297] text[298,299] close[299,306|301,305] text[306,308] end=308
```

## parses: tree

```
Document[0,308]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,308] name="html" name[17,21] content[32,308] startTag[16,32]
    attributes: Attribute[22,31] name="lang" value="en" name[22,26] value[28,30]
    childNodes[0]: Element[33,228] name="head" name[34,38] content[39,228] startTag[33,39]
      childNodes[0]: Text[39,44] value="\n    "
      childNodes[1]: Element[44,66] name="meta" selfClosing name[45,49] content[66,66] startTag[44,66]
        attributes: Attribute[50,65] name="charset" value="UTF-8" name[50,57] value[59,64]
      childNodes[2]: Text[66,71] value="\n    "
      childNodes[3]: Element[71,141] name="meta" selfClosing name[72,76] content[141,141] startTag[71,141]
        attributes[0]: Attribute[77,92] name="name" value="viewport" name[77,81] value[83,91]
        attributes[1]: Attribute[93,140] name="content" value="width=device-width, initial-scale=1.0" name[93,100] value[102,139]
      childNodes[4]: Text[141,146] value="\n    "
      childNodes[5]: Element[146,199] name="meta" selfClosing name[147,151] content[199,199] startTag[146,199]
        attributes[0]: Attribute[152,180] name="http-equiv" value="X-UA-Compatible" name[152,162] value[164,179]
        attributes[1]: Attribute[181,198] name="content" value="ie=edge" name[181,188] value[190,197]
      childNodes[6]: Text[199,204] value="\n    "
      childNodes[7]: Element[204,227] name="title" name[205,210] content[211,219] startTag[204,211] endTag[219,227]
        childNodes: Text[211,219] value="Document"
      childNodes[8]: Text[227,228] value="\n"
    childNodes[1]: Text[235,236] value="\n"
    childNodes[2]: Element[236,308] name="body" name[237,241] content[242,308] startTag[236,242]
      childNodes[0]: Text[242,247] value="\n    "
      childNodes[1]: Comment[247,265] value=" A comment "
      childNodes[2]: Text[265,270] value="\n    "
      childNodes[3]: Element[270,290] name="h1" name[271,273] content[274,285] startTag[270,274] endTag[285,290]
        childNodes: Text[274,285] value="Hello World"
      childNodes[4]: Text[290,308] value="\n\n\n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta http-equiv="X-UA-Compatible" content="ie=edge" />
    <title>Document</title>
</head>
<body>
    <!-- A comment -->
    <h1>Hello World</h1>
</body>
</html>


```

## prints {"mode":"minify"}: code

```
<!doctype html><html lang=en><head><meta charset=UTF-8><meta name=viewport content="width=device-width,initial-scale=1.0"><meta http-equiv=X-UA-Compatible content="ie=edge"><title>Document</title></head><body>
    
    <h1>Hello World</h1>



</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>Document</title>
</head>
<body>
    <!-- A comment -->
    <h1>Hello World</h1>
</body>
</html>


```
