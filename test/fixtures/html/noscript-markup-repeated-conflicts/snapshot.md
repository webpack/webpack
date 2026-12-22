## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] comment[16,36|20,33|16,20]<!-- attr[39,44|46,47|45,46|47,48]" open[36,49|37,38] text[49,50] close[50,54|52,53] close[54,65|56,64] attr[68,70|72,73|71,72|73,74]" open[65,75|66,67] text[75,76] close[76,80|78,79] open[80,90|81,89] comment[90,110|94,107|90,94]<!-- attr[113,118|120,121|119,120|121,122]" open[110,123|111,112] text[123,124] close[124,128|126,127] close[128,139|130,138] attr[142,144|146,147|145,146|147,148]" open[139,149|140,141] text[149,150] close[150,154|152,153] end=154
```

## parses: tree

```
Document[0,154]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,154] name="body" name[1,5] content[6,154] startTag[0,6]
      childNodes[0]: Element[6,65] name="noscript" name[7,15] content[16,54] startTag[6,16] endTag[54,65]
        childNodes[0]: Comment[16,36] value=" </noscript> "
        childNodes[1]: Element[36,54] name="p" name[37,38] content[49,50] startTag[36,49] endTag[50,54]
          attributes: Attribute[39,48] name="title" value="a" name[39,44] value[46,47]
          childNodes: Text[49,50] value="x"
      childNodes[1]: Element[65,80] name="i" name[66,67] content[75,76] startTag[65,75] endTag[76,80]
        attributes: Attribute[68,74] name="id" value="b" name[68,70] value[72,73]
        childNodes: Text[75,76] value="y"
      childNodes[2]: Element[80,139] name="noscript" name[81,89] content[90,128] startTag[80,90] endTag[128,139]
        childNodes[0]: Comment[90,110] value=" </noscript> "
        childNodes[1]: Element[110,128] name="p" name[111,112] content[123,124] startTag[110,123] endTag[124,128]
          attributes: Attribute[113,122] name="title" value="c" name[113,118] value[120,121]
          childNodes: Text[123,124] value="z"
      childNodes[3]: Element[139,154] name="i" name[140,141] content[149,150] startTag[139,149] endTag[150,154]
        attributes: Attribute[142,148] name="id" value="d" name[142,144] value[146,147]
        childNodes: Text[149,150] value="w"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<body><noscript><!-- </noscript> --><p title="a">x</p></noscript><i id="b">y</i><noscript><!-- </noscript> --><p title="c">z</p></noscript><i id="d">w</i>
```

## prints {"mode":"minify"}: code

```
<body><noscript><!-- </noscript> --><p title=a>x</p></noscript><i id=b>y</i><noscript><!-- </noscript> --><p title=c>z</p></noscript><i id=d>w</i>
```
