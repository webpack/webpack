## tokenizes: tokens

```
open[0,6|1,5] text[6,7] open[7,13|8,12] text[13,16] attr[22,29|31,36|30,31|36,37]" open[16,38|17,21] text[38,41] attr[47,50|52,62|51,52|62,63]" attr[64,68|70,84|69,70|84,85]" open[41,86|42,46] text[86,87] close[87,94|89,93] text[94,95] open[95,101|96,100] close[101,108|103,107] text[108,109] close[109,116|111,115] text[116,117] end=117
```

## parses: tree

```
Document[0,117]
  childNodes: Element[0,117] name="html" name[1,5] content[6,117] startTag[0,6]
    childNodes[0]: Element[7,87] name="head" name[8,12] content[13,87] startTag[7,13]
      childNodes[0]: Text[13,16] value="\n  "
      childNodes[1]: Element[16,38] name="meta" selfClosing name[17,21] content[38,38] startTag[16,38]
        attributes: Attribute[22,37] name="charset" value="UTF-8" name[22,29] value[31,36]
      childNodes[2]: Text[38,41] value="\n  "
      childNodes[3]: Element[41,86] name="link" selfClosing name[42,46] content[86,86] startTag[41,86]
        attributes[0]: Attribute[47,63] name="rel" value="stylesheet" name[47,50] value[52,62]
        attributes[1]: Attribute[64,85] name="href" value="code-guide.css" name[64,68] value[70,84]
      childNodes[4]: Text[86,87] value="\n"
    childNodes[1]: Text[94,95] value="\n"
    childNodes[2]: Element[95,117] name="body" name[96,100] content[101,117] startTag[95,101]
      childNodes: Text[108,117] value="\n\n"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<html>
<head>
  <meta charset="UTF-8" />
  <link rel="stylesheet" href="code-guide.css" />
</head>
<body></body>
</html>

```

## prints {"mode":"minify"}: code

```
<head><meta charset=UTF-8><link rel=stylesheet href=code-guide.css></head><body>

</body></html>
```

## prints {"mode":"copy"}: code

```
<html>
<head>
  <meta charset="UTF-8">
  <link rel="stylesheet" href="code-guide.css">
</head>
<body></body>
</html>

```
