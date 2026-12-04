## tokenizes: tokens

```
open[0,7|1,6] open[7,11|8,10] open[11,22|12,21] text[22,32] end=32
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,32] name="table" name[1,6] content[7,32] startTag[0,7]
        childNodes: Element[7,32] name="tbody" name[8,10] content[11,32]
          childNodes: Element[7,32] name="tr" name[8,10] content[11,32]
            childNodes: Element[7,32] name="td" name[8,10] content[11,32] startTag[7,11]
              childNodes: Element[11,32] name="plaintext" name[12,21] content[22,32] startTag[11,22]
                childNodes: Text[22,32] value="a&amp;b<p>"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,11]:unexpected-cell-in-table-body warning[32,32]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<table><td><plaintext>a&amp;b<p>
```

## parses {"check":{"fixture":"documentTree"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,32] name="table" name[1,6] content[7,32] startTag[0,7]
        childNodes: Element[7,32] name="tbody" name[8,10] content[11,32]
          childNodes: Element[7,32] name="tr" name[8,10] content[11,32]
            childNodes: Element[7,32] name="td" name[8,10] content[11,32] startTag[7,11]
              childNodes: Element[11,32] name="plaintext" name[12,21] content[22,32] startTag[11,22]
                childNodes: Text[22,32] value="a&amp;b<p>"
```

## parses {"check":{"fixture":"documentTree"}}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,11]:unexpected-cell-in-table-body warning[32,32]:expected-closing-tag-but-got-eof
```

## parses {"check":{"fixture":"documentTree"}}: check

```
{"asserted":["Document[0,0]\n  childNodes: Element[0,0] name=\"html\"\n    childNodes[0]: Element[0,0] name=\"head\"\n    childNodes[1]: Element[0,0] name=\"body\"\n      childNodes: Element[0,32] name=\"table\" name[1,6] content[7,32] startTag[0,7]\n        childNodes: Element[7,32] name=\"tbody\" name[8,10] content[11,32]\n          childNodes: Element[7,32] name=\"tr\" name[8,10] content[11,32]\n            childNodes: Element[7,32] name=\"td\" name[8,10] content[11,32] startTag[7,11]\n              childNodes: Element[11,32] name=\"plaintext\" name[12,21] content[22,32] startTag[11,22]\n                childNodes: Text[22,32] value=\"a&amp;b<p>\""]}
```
