## tokenizes: tokens

```
open[0,5|1,4] open[5,15|6,14] text[15,16] close[16,27|18,26] close[27,33|29,32] end=33
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,33] name="div" name[1,4] content[5,27] startTag[0,5] endTag[27,33]
        childNodes: Element[5,27] name="noframes" name[6,14] content[15,16] startTag[5,15] endTag[16,27]
          childNodes: Text[15,16] value=" "
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<div><noframes> </noframes></div>
```

## prints {"mode":"minify","removeEmptyElements":true,"collapseWhitespace":"all"}: code

```
<div><noframes> </noframes></div>
```
