## tokenizes: tokens

```
open[0,7|1,6] open[7,13|8,12] close[13,21|15,20] close[21,28|23,27] text[28,29] end=29
```

## parses: tree

```
Document[0,29]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,21] name="table" name[1,6] content[7,13] startTag[0,7] endTag[13,21]
        childNodes: Element[7,13] name="form" name[8,12] content[13,13] startTag[7,13]
      childNodes[1]: Text[28,29] value="x"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,13]:unexpected-form-in-table warning[21,28]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<table><form></form></table>x
```

## prints {"mode":"copy"}: code

```
<table><form></table></form>x
```
