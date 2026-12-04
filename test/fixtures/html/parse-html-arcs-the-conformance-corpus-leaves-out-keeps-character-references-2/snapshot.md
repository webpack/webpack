## tokenizes: tokens

```
open[0,7|1,6] open[7,18|8,17] text[18,28] end=28
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[7,28] name="plaintext" name[8,17] content[18,28] startTag[7,18]
        childNodes: Text[18,28] value="a&amp;b<p>"
      childNodes[1]: Element[0,28] name="table" name[1,6] content[7,28] startTag[0,7]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,18]:unexpected-start-tag-implies-table-voodoo warning[18,19]:unexpected-character-implies-table-voodoo warning[19,20]:unexpected-character-implies-table-voodoo warning[20,21]:unexpected-character-implies-table-voodoo warning[21,22]:unexpected-character-implies-table-voodoo warning[22,23]:unexpected-character-implies-table-voodoo warning[23,24]:unexpected-character-implies-table-voodoo warning[24,25]:unexpected-character-implies-table-voodoo warning[25,26]:unexpected-character-implies-table-voodoo warning[26,27]:unexpected-character-implies-table-voodoo warning[27,28]:unexpected-character-implies-table-voodoo warning[28,28]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<table><plaintext>a&amp;b<p>
```

## parses {"check":{"fixture":"documentTree"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[7,28] name="plaintext" name[8,17] content[18,28] startTag[7,18]
        childNodes: Text[18,28] value="a&amp;b<p>"
      childNodes[1]: Element[0,28] name="table" name[1,6] content[7,28] startTag[0,7]
```

## parses {"check":{"fixture":"documentTree"}}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,18]:unexpected-start-tag-implies-table-voodoo warning[18,19]:unexpected-character-implies-table-voodoo warning[19,20]:unexpected-character-implies-table-voodoo warning[20,21]:unexpected-character-implies-table-voodoo warning[21,22]:unexpected-character-implies-table-voodoo warning[22,23]:unexpected-character-implies-table-voodoo warning[23,24]:unexpected-character-implies-table-voodoo warning[24,25]:unexpected-character-implies-table-voodoo warning[25,26]:unexpected-character-implies-table-voodoo warning[26,27]:unexpected-character-implies-table-voodoo warning[27,28]:unexpected-character-implies-table-voodoo warning[28,28]:expected-closing-tag-but-got-eof
```

## parses {"check":{"fixture":"documentTree"}}: check

```
{"asserted":["Document[0,0]\n  childNodes: Element[0,0] name=\"html\"\n    childNodes[0]: Element[0,0] name=\"head\"\n    childNodes[1]: Element[0,0] name=\"body\"\n      childNodes[0]: Element[7,28] name=\"plaintext\" name[8,17] content[18,28] startTag[7,18]\n        childNodes: Text[18,28] value=\"a&amp;b<p>\"\n      childNodes[1]: Element[0,28] name=\"table\" name[1,6] content[7,28] startTag[0,7]"]}
```
