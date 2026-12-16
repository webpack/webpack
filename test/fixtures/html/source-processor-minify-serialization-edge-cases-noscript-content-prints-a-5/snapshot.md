## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] open[16,26|17,25] text[26,27] close[27,38|29,37] text[38,47] close[47,59|49,57] text[59,64] open[64,67|65,66] text[67,68] end=68
```

## parses: tree

```
Document[0,68]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,68] name="body" name[1,5] content[6,68] startTag[0,6]
      childNodes[0]: Element[6,59] name="noscript" name[7,15] content[16,47] startTag[6,16] endTag[47,59]
        childNodes[0]: Element[16,38] name="noscript" name[17,25] content[26,27] startTag[16,26] endTag[27,38]
          childNodes: Text[26,27] value="a"
        childNodes[1]: Text[38,47] value="b & c"
      childNodes[1]: Text[59,64] value="<d"
      childNodes[2]: Element[64,68] name="p" name[65,66] content[67,68] startTag[64,67]
        childNodes: Text[67,68] value="x"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<body><noscript><noscript>a</noscript>b &amp; c</noscript>&lt;d<p>x
```

## prints {"mode":"minify"}: code

```
<body><NOSCRIPT><noscript>a</noscript>b &amp; c</noscript >&lt;d<p>x
```

## prints {"mode":"copy"}: code

```
<body><NOSCRIPT><noscript>a</noscript>b &amp; c</noscript >&lt;d<p>x
```
