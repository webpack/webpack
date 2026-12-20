## tokenizes: tokens

```
open[0,7|1,6] text[7,8] open[8,12|9,11] open[12,16|13,15] text[16,17] close[17,22|19,21] close[22,27|24,26] text[27,28] close[28,36|30,35] end=36
```

## parses: tree

```
Document[0,36]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[7,8] value="ac"
      childNodes[1]: Element[0,36] name="table" name[1,6] content[7,28] startTag[0,7] endTag[28,36]
        childNodes: Element[8,28] name="tbody" name[9,11] content[12,28]
          childNodes: Element[8,22] name="tr" name[9,11] content[12,22] startTag[8,12]
            childNodes: Element[12,22] name="td" name[13,15] content[16,17] startTag[12,16] endTag[17,22]
              childNodes: Text[16,17] value="b"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,8]:unexpected-character-implies-table-voodoo warning[27,28]:unexpected-character-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
ac<table><tr><td>b</td></tr></table>
```

## prints {"mode":"minify"}: code

```
ac<table><tr><td>b</table>
```

## prints {"mode":"copy"}: code

```
<table>a<tr><td>b</td></tr>c</table>
```
