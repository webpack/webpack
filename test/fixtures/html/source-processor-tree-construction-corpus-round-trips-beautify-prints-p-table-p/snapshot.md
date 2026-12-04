## tokenizes: tokens

```
open[0,3|1,2] open[3,10|4,9] close[10,14|12,13] end=14
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,14] name="p" name[1,2] content[3,10] startTag[0,3] endTag[10,14]
        childNodes[0]: Element[10,14] name="p" name[11,13] content[14,10] endTag[10,14]
        childNodes[1]: Element[3,14] name="table" name[4,9] content[10,14] startTag[3,10]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[10,14]:unexpected-end-tag-implies-table-voodoo warning[10,14]:unexpected-end-tag warning[14,14]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<p><table><p></p></table>
```

## prints {"mode":"beautify"}: code

```
<p><table><p></p></table></p>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,14] name="p" name[1,2] content[3,10] startTag[0,3] endTag[10,14]
        childNodes[0]: Element[10,14] name="p" name[11,13] content[14,10] endTag[10,14]
        childNodes[1]: Element[3,14] name="table" name[4,9] content[10,14] startTag[3,10]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[10,14]:unexpected-end-tag-implies-table-voodoo warning[10,14]:unexpected-end-tag warning[14,14]:expected-closing-tag-but-got-eof
```
