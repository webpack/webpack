## tokenizes: tokens

```
warning[2,3]:unexpected-null-character open[0,5|1,4] text[5,6] warning[9,10]:unexpected-null-character close[6,12|8,11] warning[14,15]:unexpected-null-character open[12,16|13,15] text[16,17] end=17
```

## parses: tree

```
Document[0,17]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,12] name="a�b" name[1,4] content[5,6] startTag[0,5] endTag[6,12]
        childNodes: Text[5,6] value="x"
      childNodes[1]: Element[12,17] name="c�" name[13,15] content[16,17] startTag[12,16]
        childNodes: Text[16,17] value="y"
```

## parses: errors

```
warning[2,3]:unexpected-null-character warning[0,5]:expected-doctype-but-got-start-tag warning[9,10]:unexpected-null-character warning[14,15]:unexpected-null-character warning[17,17]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<a\u0000b>x</a\u0000b><c\u0000>y</c\u0000>
```

## prints {"mode":"copy"}: code

```
<a\u0000b>x</a\u0000b><c\u0000>y
```

## parses {"entry":"tokenize","options":{"skipsAfter":"the first open tag"}}: tokens

```
warning[2,3]:unexpected-null-character open[0,5|1,4] warning[9,10]:unexpected-null-character close[6,12|8,11] warning[14,15]:unexpected-null-character open[12,16|13,15] text[16,17] end=17
```
