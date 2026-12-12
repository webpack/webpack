## tokenizes: tokens

```
open[0,7|1,6] text[7,8] open[8,12|9,11] open[12,16|13,15] text[16,17] close[17,25|19,24] end=25
```

## parses: tree

```
Document[0,25]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[7,8] value="x"
      childNodes[1]: Element[0,25] name="table" name[1,6] content[7,17] startTag[0,7] endTag[17,25]
        childNodes: Element[8,25] name="tbody" name[9,11] content[12,25]
          childNodes: Element[8,25] name="tr" name[9,11] content[12,25] startTag[8,12]
            childNodes: Element[12,25] name="td" name[13,15] content[16,25] startTag[12,16]
              childNodes: Text[16,17] value="a"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,8]:unexpected-character-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
x<table><tr><td>a</td></tr></table>
```

## prints {"mode":"minify"}: code

```
x<table><tr><td>a</table>
```

## prints {"mode":"copy"}: code

```
<table>x<tr><td>a</table>
```
