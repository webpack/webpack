## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] open[16,26|17,25] text[26,27] close[27,38|29,37] text[38,39] close[39,50|41,49] text[50,51] open[51,54|52,53] text[54,55] end=55
```

## parses: tree

```
Document[0,55]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,55] name="body" name[1,5] content[6,55] startTag[0,6]
      childNodes[0]: Element[6,50] name="noscript" name[7,15] content[16,39] startTag[6,16] endTag[39,50]
        childNodes[0]: Element[16,38] name="noscript" name[17,25] content[26,27] startTag[16,26] endTag[27,38]
          childNodes: Text[26,27] value="a"
        childNodes[1]: Text[38,39] value="b"
      childNodes[1]: Text[50,51] value="\n"
      childNodes[2]: Element[51,55] name="p" name[52,53] content[54,55] startTag[51,54]
        childNodes: Text[54,55] value="x"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<body><noscript><noscript>a</noscript>b</noscript>
<p>x
```
