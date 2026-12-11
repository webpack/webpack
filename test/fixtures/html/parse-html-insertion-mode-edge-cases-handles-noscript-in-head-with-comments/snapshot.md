## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] comment[16,24|20,21|16,20]<!-- text[24,25] open[25,31|26,30] close[31,37|33,36] open[37,43|38,42] close[43,54|45,53] close[54,61|56,60] end=61
```

## parses: tree

```
Document[0,61]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,54] name="head" name[1,5] content[6,54] startTag[0,6]
      childNodes: Element[6,43] name="noscript" name[7,15] content[16,43] startTag[6,16]
        childNodes[0]: Comment[16,24] value="c"
        childNodes[1]: Text[24,25] value=" "
        childNodes[2]: Element[25,31] name="link" selfClosing name[26,30] content[31,31] startTag[25,31]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[31,37]:unexpected-end-tag warning[37,43]:unexpected-start-tag
```

## prints {"mode":"beautify"}: code

```
<head><noscript><!--c--> <link></div><head></noscript></head>
```
