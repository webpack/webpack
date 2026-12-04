## tokenizes: tokens

```
open[0,7|1,6] open[7,16|8,15] open[16,27|17,26] text[27,37] end=37
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="table" name[1,6] content[7,37] startTag[0,7]
        childNodes: Element[7,37] name="caption" name[8,15] content[16,37] startTag[7,16]
          childNodes: Element[16,37] name="plaintext" name[17,26] content[27,37] startTag[16,27]
            childNodes: Text[27,37] value="a&amp;b<p>"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[37,37]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<table><caption><plaintext>a&amp;b<p>
```

## parses {"check":{"fixture":"documentTree"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="table" name[1,6] content[7,37] startTag[0,7]
        childNodes: Element[7,37] name="caption" name[8,15] content[16,37] startTag[7,16]
          childNodes: Element[16,37] name="plaintext" name[17,26] content[27,37] startTag[16,27]
            childNodes: Text[27,37] value="a&amp;b<p>"
```

## parses {"check":{"fixture":"documentTree"}}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[37,37]:expected-closing-tag-but-got-eof
```

## parses {"check":{"fixture":"documentTree"}}: check

```
{"asserted":["Document[0,0]\n  childNodes: Element[0,0] name=\"html\"\n    childNodes[0]: Element[0,0] name=\"head\"\n    childNodes[1]: Element[0,0] name=\"body\"\n      childNodes: Element[0,37] name=\"table\" name[1,6] content[7,37] startTag[0,7]\n        childNodes: Element[7,37] name=\"caption\" name[8,15] content[16,37] startTag[7,16]\n          childNodes: Element[16,37] name=\"plaintext\" name[17,26] content[27,37] startTag[16,27]\n            childNodes: Text[27,37] value=\"a&amp;b<p>\""]}
```
