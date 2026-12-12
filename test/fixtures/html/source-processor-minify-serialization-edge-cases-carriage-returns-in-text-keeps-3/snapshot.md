## tokenizes: tokens

```
open[0,7|1,6] text[7,9] open[9,13|10,12] open[13,17|14,16] text[17,18] close[18,26|20,25] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,26] name="table" name[1,6] content[7,18] startTag[0,7] endTag[18,26]
        childNodes[0]: Text[7,9] value="\n\t"
        childNodes[1]: Element[9,26] name="tbody" name[10,12] content[13,26]
          childNodes: Element[9,26] name="tr" name[10,12] content[13,26] startTag[9,13]
            childNodes: Element[13,26] name="td" name[14,16] content[17,26] startTag[13,17]
              childNodes: Text[17,18] value="x"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<table>
	<tr><td>x</td></tr></table>
```

## prints {"mode":"minify"}: code

```
<table>
	<tr><td>x</table>
```

## prints {"mode":"copy"}: code

```
<table>
	<tr><td>x</table>
```
