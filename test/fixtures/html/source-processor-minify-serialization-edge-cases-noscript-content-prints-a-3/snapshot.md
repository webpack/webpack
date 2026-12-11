## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] open[16,26|17,25] text[26,27] close[27,38|29,37] text[38,41] close[41,52|43,51] text[52,54] open[54,57|55,56] text[57,58] end=58
```

## parses: tree

```
Document[0,58]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,58] name="body" name[1,5] content[6,58] startTag[0,6]
      childNodes[0]: Element[6,52] name="noscript" name[7,15] content[16,41] startTag[6,16] endTag[41,52]
        childNodes[0]: Element[16,38] name="noscript" name[17,25] content[26,27] startTag[16,26] endTag[27,38]
          childNodes: Text[26,27] value="a"
        childNodes[1]: Text[38,41] value="b\n"
      childNodes[1]: Text[52,54] value="\n"
      childNodes[2]: Element[54,58] name="p" name[55,56] content[57,58] startTag[54,57]
        childNodes: Text[57,58] value="x"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
"<body><noscript><noscript>a</noscript>b\r\n</noscript>\r\n<p>x"
```
