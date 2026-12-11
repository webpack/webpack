## tokenizes: tokens

```
open[0,7|1,6] text[7,8] close[8,16|10,15] open[16,21|17,20] text[21,22] close[22,28|24,27] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[7,8] value="x"
      childNodes[1]: Element[0,16] name="table" name[1,6] content[7,8] startTag[0,7] endTag[8,16]
      childNodes[2]: Element[16,28] name="div" name[17,20] content[21,22] startTag[16,21] endTag[22,28]
        childNodes: Text[21,22] value="a"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,8]:unexpected-character-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
x<table></table><div>a</div>
```

## prints {"mode":"copy"}: code

```
<table>x</table><div>a</div>
```
