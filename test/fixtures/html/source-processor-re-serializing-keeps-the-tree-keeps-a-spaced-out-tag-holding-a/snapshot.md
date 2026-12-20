## tokenizes: tokens

```
open[0,4|1,2] open[4,11|5,10] open[11,14|12,13] open[14,21|15,20] text[21,22] open[22,27|23,26] end=27
```

## parses: tree

```
Document[0,27]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,27] name="b" name[1,2] content[4,27] startTag[0,4]
        childNodes[0]: Element[11,14] name="b" name[12,13] content[14,14] startTag[11,14]
        childNodes[1]: Element[4,14] name="table" name[5,10] content[11,14] startTag[4,11]
        childNodes[2]: Element[0,0] name="b"
          childNodes[0]: Text[21,22] value="x"
          childNodes[1]: Element[22,27] name="div" name[23,26] content[27,27] startTag[22,27]
        childNodes[3]: Element[14,27] name="table" name[15,20] content[21,27] startTag[14,21]
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[11,14]:unexpected-start-tag-implies-table-voodoo warning[14,21]:unexpected-start-tag-implies-end-tag warning[21,22]:unexpected-character-implies-table-voodoo warning[22,27]:unexpected-start-tag-implies-table-voodoo warning[27,27]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<b><table><b><table>x<div>
```

## prints {"mode":"minify"}: code

```
<b ><table><b><table>x<div>
```

## prints {"mode":"copy"}: code

```
<b ><table><b><table>x<div>
```
