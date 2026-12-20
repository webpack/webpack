## tokenizes: tokens

```
open[0,7|1,6] open[7,17|8,16] text[17,26] open[26,31|27,30] close[31,42|33,41] close[42,50|44,49] end=50
```

## parses: tree

```
Document[0,50]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,50] name="table" name[1,6] content[7,42] startTag[0,7] endTag[42,50]
        childNodes: Element[7,31] name="colgroup" name[8,16] content[17,31] startTag[7,17]
          childNodes[0]: Text[17,26] value="\n\t"
          childNodes[1]: Element[26,31] name="col" selfClosing name[27,30] content[31,31] startTag[26,31]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<table><colgroup>&#10;&#9;<col /></colgroup></table>
```

## prints {"mode":"minify"}: code

```
<table><colgroup>
	<col></table>
```

## prints {"mode":"copy"}: code

```
<table><colgroup>&#10;&#9;<col></colgroup></table>
```
