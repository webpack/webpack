## tokenizes: tokens

```
open[0,7|1,6] open[7,10|8,9] open[10,14|11,13] text[14,15] end=15
```

## parses: tree

```
Document[0,15]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[7,10] name="a" name[8,9] content[10,10] startTag[7,10]
      childNodes[1]: Element[0,0] name="a"
        childNodes: Text[14,15] value="0"
      childNodes[2]: Element[0,15] name="table" name[1,6] content[7,15] startTag[0,7]
        childNodes: Element[10,15] name="tbody" name[11,13] content[14,15]
          childNodes: Element[10,15] name="tr" name[11,13] content[14,15] startTag[10,14]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,10]:unexpected-start-tag-implies-table-voodoo warning[14,15]:unexpected-character-implies-table-voodoo warning[15,15]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<a></a><a>0</a><table><tr></tr></table>
```

## prints {"mode":"minify"}: code

```
<a></a><a>0</a><table><tr></table>
```

## prints {"mode":"copy"}: code

```
<table><a><tr>0
```
