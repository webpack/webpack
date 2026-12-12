## tokenizes: tokens

```
open[0,7|1,6] open[7,17|8,16] text[17,20] open[20,25|21,24] close[25,36|27,35] close[36,44|38,43] end=44
```

## parses: tree

```
Document[0,44]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,44] name="table" name[1,6] content[7,36] startTag[0,7] endTag[36,44]
        childNodes: Element[7,25] name="colgroup" name[8,16] content[17,25] startTag[7,17]
          childNodes[0]: Text[17,20] value="\n\t"
          childNodes[1]: Element[20,25] name="col" selfClosing name[21,24] content[25,25] startTag[20,25]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<table><colgroup>
	<col></colgroup></table>
```

## prints {"mode":"minify"}: code

```
<table><colgroup>
	<col></table>
```

## prints {"mode":"copy"}: code

```
"<table><colgroup>\r\n\t<col></colgroup></table>"
```
