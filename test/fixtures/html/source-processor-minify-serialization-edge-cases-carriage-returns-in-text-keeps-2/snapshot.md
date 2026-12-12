## tokenizes: tokens

```
open[0,7|1,6] text[7,10] open[10,14|11,13] open[14,18|15,17] text[18,19] close[19,27|21,26] end=27
```

## parses: tree

```
Document[0,27]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,27] name="table" name[1,6] content[7,19] startTag[0,7] endTag[19,27]
        childNodes[0]: Text[7,10] value="\n\t"
        childNodes[1]: Element[10,27] name="tbody" name[11,13] content[14,27]
          childNodes: Element[10,27] name="tr" name[11,13] content[14,27] startTag[10,14]
            childNodes: Element[14,27] name="td" name[15,17] content[18,27] startTag[14,18]
              childNodes: Text[18,19] value="x"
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
"<table>\r\n\t<tr><td>x</table>"
```
