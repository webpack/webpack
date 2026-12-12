## tokenizes: tokens

```
open[0,7|1,6] open[7,10|8,9] text[10,11] open[11,15|12,14] text[15,16] close[16,21|18,20] text[21,22] close[22,30|24,29] end=30
```

## parses: tree

```
Document[0,30]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[7,11] name="a" name[8,9] content[10,11] startTag[7,10]
        childNodes: Text[10,11] value="1"
      childNodes[1]: Element[0,0] name="a"
        childNodes: Text[21,22] value="3"
      childNodes[2]: Element[0,30] name="table" name[1,6] content[7,22] startTag[0,7] endTag[22,30]
        childNodes: Element[11,22] name="tbody" name[12,14] content[15,22]
          childNodes: Element[11,22] name="tr" name[12,14] content[15,22]
            childNodes: Element[11,21] name="td" name[12,14] content[15,16] startTag[11,15] endTag[16,21]
              childNodes: Text[15,16] value="2"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,10]:unexpected-start-tag-implies-table-voodoo warning[10,11]:unexpected-character-implies-table-voodoo warning[11,15]:unexpected-cell-in-table-body warning[21,22]:unexpected-character-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
<a>1</a><a>3</a><table><td>2</td></table>
```

## prints {"mode":"minify"}: code

```
<a>1</a><a>3</a><table><td>2</table>
```

## prints {"mode":"copy"}: code

```
<table><a>1<td>2</td>3</table>
```
