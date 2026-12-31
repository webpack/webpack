## tokenizes: tokens

```
open[0,4|1,3] text[4,5] open[5,8|6,7] open[8,15|9,14] open[15,19|16,18] open[19,22|20,21] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[4,5] value="\n"
      childNodes[1]: Element[5,22] name="p" name[6,7] content[8,22] startTag[5,8]
        childNodes[0]: Element[19,22] name="p" name[20,21] content[22,22] startTag[19,22]
        childNodes[1]: Element[8,22] name="table" name[9,14] content[15,22] startTag[8,15]
          childNodes: Element[15,22] name="tbody" name[16,18] content[19,22]
            childNodes: Element[15,22] name="tr" name[16,18] content[19,22] startTag[15,19]
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[0,4]:unexpected-start-tag-ignored warning[19,22]:unexpected-start-tag-implies-table-voodoo warning[22,22]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<body>
<p><table><tr><p>
```

## prints {"mode":"copy"}: code

```
<tr>
<p><table><tr><p>
```
