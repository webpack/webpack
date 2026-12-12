## tokenizes: tokens

```
open[0,7|1,6] open[7,17|8,16] text[17,19] close[19,27|21,26] end=27
```

## parses: tree

```
Document[0,27]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[18,19] value="x"
      childNodes[1]: Element[0,27] name="table" name[1,6] content[7,19] startTag[0,7] endTag[19,27]
        childNodes: Element[7,18] name="colgroup" name[8,16] content[17,18] startTag[7,17]
          childNodes: Text[17,18] value=" "
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[18,19]:unexpected-character-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
x<table><colgroup> </colgroup></table>
```

## prints {"mode":"minify"}: code

```
x<table><colgroup> </table>
```

## prints {"mode":"copy"}: code

```
<table><colgroup> x</table>
```
