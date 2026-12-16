## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] attr[22,26|28,30|27,28|30,31]" open[16,32|17,21] text[32,33] open[33,39|34,38] text[39,44] open[44,51|45,50] text[51,94] close[94,102|96,101] text[102,103] close[103,110|105,109] text[110,111] open[111,117|112,116] close[117,124|119,123] text[124,125] close[125,132|127,131] text[132,134] end=134
```

## parses: tree

```
Document[0,134]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,134] name="html" name[17,21] content[32,134] startTag[16,32]
    attributes: Attribute[22,31] name="lang" value="en" name[22,26] value[28,30]
    childNodes[0]: Element[33,103] name="head" name[34,38] content[39,103] startTag[33,39]
      childNodes[0]: Text[39,44] value="\n    "
      childNodes[1]: Element[44,102] name="style" name[45,50] content[51,94] startTag[44,51] endTag[94,102]
        childNodes: Text[51,94] value="\n    blink{\n\n        display:  none ;}\n    "
      childNodes[2]: Text[102,103] value="\n"
    childNodes[1]: Text[110,111] value="\n"
    childNodes[2]: Element[111,134] name="body" name[112,116] content[117,134] startTag[111,117]
      childNodes: Text[124,134] value="\n\n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html lang="en">
<head>
    <style>
    blink{

        display:  none ;}
    </style>
</head>
<body></body>
</html>


```

## prints {"mode":"minify"}: code

```
<!doctype html><html lang=en><head><style>
    blink{

        display:  none ;}
    </style></head><body>


</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html lang="en">
<head>
    <style>
    blink{

        display:  none ;}
    </style>
</head>
<body></body>
</html>


```
