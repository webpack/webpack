## tokenizes: tokens

```
open[0,3|1,2] text[3,4] close[4,8|6,7] open[8,14|9,13] close[14,21|16,20] open[21,27|22,26] close[27,34|29,33] end=34
```

## parses: tree

```
Document[0,34]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,8] name="p" name[1,2] content[3,4] startTag[0,3] endTag[4,8]
        childNodes: Text[3,4] value="x"
      childNodes[1]: Element[8,21] name="span" name[9,13] content[14,14] startTag[8,14] endTag[14,21]
      childNodes[2]: Element[21,27] name="form" name[22,26] content[27,27] startTag[21,27]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p>x</p><span></span><form></form>
```

## prints {"mode":"minify","removeEmptyElements":true}: code

```
<p>x<form></form>
```
