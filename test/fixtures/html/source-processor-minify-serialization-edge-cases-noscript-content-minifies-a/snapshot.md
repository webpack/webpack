## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] open[16,26|17,25] text[26,27] close[27,38|29,37] open[38,41|39,40] text[41,42] close[42,53|44,52] text[53,54] close[54,58|56,57] end=58
```

## parses: tree

```
Document[0,58]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,58] name="body" name[1,5] content[6,58] startTag[0,6]
      childNodes: Element[6,58] name="noscript" name[7,15] content[16,58] startTag[6,16]
        childNodes[0]: Element[16,38] name="noscript" name[17,25] content[26,27] startTag[16,26] endTag[27,38]
          childNodes: Text[26,27] value="a"
        childNodes[1]: Element[38,58] name="p" name[39,40] content[41,54] startTag[38,41] endTag[54,58]
          childNodes: Text[41,54] value="bc"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[42,53]:unexpected-end-tag warning[58,58]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<body><noscript><noscript>a</noscript><p>bc</p></body>
```

## prints {"mode":"minify"}: code

```
<body><noscript><noscript>a</noscript><p>bc</body>
```

## prints {"mode":"copy"}: code

```
<body><noscript><noscript>a</noscript><p>b</noscript>c</p>
```
