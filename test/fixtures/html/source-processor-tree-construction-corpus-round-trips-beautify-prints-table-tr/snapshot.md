## tokenizes: tokens

```
open[0,7|1,6] open[7,11|8,10] open[11,16|12,15] open[16,20|17,19] end=20
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[11,16] name="div" name[12,15] content[16,16] startTag[11,16]
      childNodes[1]: Element[0,20] name="table" name[1,6] content[7,20] startTag[0,7]
        childNodes: Element[7,20] name="tbody" name[8,10] content[11,20]
          childNodes: Element[7,20] name="tr" name[8,10] content[11,20] startTag[7,11]
            childNodes: Element[16,20] name="td" name[17,19] content[20,20] startTag[16,20]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[11,16]:unexpected-start-tag-implies-table-voodoo warning[20,20]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<div></div><table><tr><td></table>
```

## prints {"mode":"beautify"}: code

```
<div></div><table><tr><td></td></tr></table>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[11,16] name="div" name[12,15] content[16,16] startTag[11,16]
      childNodes[1]: Element[0,20] name="table" name[1,6] content[7,20] startTag[0,7]
        childNodes: Element[7,20] name="tbody" name[8,10] content[11,20]
          childNodes: Element[7,20] name="tr" name[8,10] content[11,20] startTag[7,11]
            childNodes: Element[16,20] name="td" name[17,19] content[20,20] startTag[16,20]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[11,16]:unexpected-start-tag-implies-table-voodoo warning[20,20]:expected-closing-tag-but-got-eof
```
