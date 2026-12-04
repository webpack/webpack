## tokenizes: tokens

```
open[0,3|1,2] open[3,10|4,9] open[10,13|11,12] close[13,17|15,16] close[17,25|19,24] close[25,29|27,28] end=29
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,29] name="p" name[1,2] content[3,25] startTag[0,3] endTag[25,29]
        childNodes[0]: Element[10,17] name="p" name[11,12] content[13,13] startTag[10,13] endTag[13,17]
        childNodes[1]: Element[3,25] name="table" name[4,9] content[10,17] startTag[3,10] endTag[17,25]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[10,13]:unexpected-start-tag-implies-table-voodoo warning[13,17]:unexpected-end-tag-implies-table-voodoo
```

## prints {"mode":"minify"}: code

```
<p><table><p></p></table>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,29] name="p" name[1,2] content[3,25] startTag[0,3] endTag[25,29]
        childNodes[0]: Element[10,17] name="p" name[11,12] content[13,13] startTag[10,13] endTag[13,17]
        childNodes[1]: Element[3,25] name="table" name[4,9] content[10,17] startTag[3,10] endTag[17,25]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[10,13]:unexpected-start-tag-implies-table-voodoo warning[13,17]:unexpected-end-tag-implies-table-voodoo
```
