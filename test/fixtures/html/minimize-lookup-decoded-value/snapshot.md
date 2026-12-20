## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] text[22,23] attr[29,33|35,83|34,35|83,84]" attr[85,92|94,129|93,94|129,130]" open[23,131|24,28] text[131,132] attr[139,143|145,193|144,145|193,194]" open[132,195|133,138] text[195,207] close[207,215|209,214] text[215,216] attr[224,228|230,320|229,230|320,321]" open[216,322|217,223] text[322,329] close[329,338|331,337] text[338,339] close[339,346|341,345] text[346,347] open[347,353|348,352] text[353,354] attr[361,365|367,391|366,367|391,392]" open[354,393|355,360] text[393,394] close[394,401|396,400] text[401,402] close[402,409|404,408] text[409,410] end=410
```

## parses: tree

```
Document[0,410]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[16,339] name="head" name[17,21] content[22,339] startTag[16,22]
      childNodes[0]: Text[22,23] value="\n"
      childNodes[1]: Element[23,131] name="meta" selfClosing name[24,28] content[131,131] startTag[23,131]
        attributes[0]: Attribute[29,84] name="name" value="viewport" name[29,33] value[35,83]
        attributes[1]: Attribute[85,130] name="content" value="width=device-width, initial-scale=1" name[85,92] value[94,129]
      childNodes[2]: Text[131,132] value="\n"
      childNodes[3]: Element[132,215] name="style" name[133,138] content[195,207] startTag[132,195] endTag[207,215]
        attributes: Attribute[139,194] name="type" value="text/css" name[139,143] value[145,193]
        childNodes: Text[195,207] value="a{color:red}"
      childNodes[4]: Text[215,216] value="\n"
      childNodes[5]: Element[216,338] name="script" name[217,223] content[322,329] startTag[216,322] endTag[329,338]
        attributes: Attribute[224,321] name="type" value="text/javascript" name[224,228] value[230,320]
        childNodes: Text[322,329] value="var a=1"
      childNodes[6]: Text[338,339] value="\n"
    childNodes[1]: Text[346,347] value="\n"
    childNodes[2]: Element[347,410] name="body" name[348,352] content[353,410] startTag[347,353]
      childNodes[0]: Text[353,354] value="\n"
      childNodes[1]: Element[354,393] name="input" selfClosing name[355,360] content[393,393] startTag[354,393]
        attributes: Attribute[361,392] name="type" value="text" name[361,365] value[367,391]
      childNodes[2]: Text[393,410] value="\n\n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<head>
<meta
    name="&#x76;&#x69;&#x65;&#x77;&#x70;&#x6f;&#x72;&#x74;"
    content="width=device-width, initial-scale=1"
  />
<style type="&#x74;&#x65;&#x78;&#x74;&#x2f;&#x63;&#x73;&#x73;"
    >a{color:red}</style
  >
<script
    type="&#x74;&#x65;&#x78;&#x74;&#x2f;&#x6a;&#x61;&#x76;&#x61;&#x73;&#x63;&#x72;&#x69;&#x70;&#x74;"
    >var a=1</script
  >
</head>
<body>
<input type="&#x74;&#x65;&#x78;&#x74;" />


</body></html>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><meta name=viewport content="width=device-width,initial-scale=1"><style type=text/css>a{color:red}</style><script type=text/javascript>var a=1</script></head><body>
<input type=text>


</body></html>
```

## prints {"mode":"minify","removeRedundantAttributes":"all"}: code

```
<!doctype html><head><meta name=viewport content="width=device-width,initial-scale=1"><style>a{color:red}</style><script>var a=1</script></head><body>
<input>


</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<head>
<meta name="&#x76;&#x69;&#x65;&#x77;&#x70;&#x6f;&#x72;&#x74;" content="width=device-width, initial-scale=1">
<style type="&#x74;&#x65;&#x78;&#x74;&#x2f;&#x63;&#x73;&#x73;">a{color:red}</style>
<script type="&#x74;&#x65;&#x78;&#x74;&#x2f;&#x6a;&#x61;&#x76;&#x61;&#x73;&#x63;&#x72;&#x69;&#x70;&#x74;">var a=1</script>
</head>
<body>
<input type="&#x74;&#x65;&#x78;&#x74;">
</body>
</html>

```
