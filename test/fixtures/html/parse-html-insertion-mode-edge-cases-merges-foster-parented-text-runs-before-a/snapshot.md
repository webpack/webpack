## tokenizes: tokens

```
open[0,7|1,6] text[7,8] open[8,12|9,11] close[12,17|14,16] text[17,18] close[18,26|20,25] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[7,8] value="xy"
      childNodes[1]: Element[0,26] name="table" name[1,6] content[7,18] startTag[0,7] endTag[18,26]
        childNodes: Element[8,18] name="tbody" name[9,11] content[12,18]
          childNodes: Element[8,12] name="tr" name[9,11] content[12,12] startTag[8,12]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,8]:unexpected-character-implies-table-voodoo warning[17,18]:unexpected-character-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
xy<table><tr></tr></table>
```

## prints {"mode":"minify"}: code

```
xy<table><tr></table>
```

## prints {"mode":"copy"}: code

```
<table>x<tr></tr>y</table>
```
