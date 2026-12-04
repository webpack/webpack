## tokenizes: tokens

```
open[0,5|1,4] open[5,10|6,9] text[10,12] close[12,18|14,17] close[18,24|20,23] end=24
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,24] name="div" name[1,4] content[5,18] startTag[0,5] endTag[18,24]
        childNodes: Element[5,18] name="pre" name[6,9] content[10,12] startTag[5,10] endTag[12,18]
          childNodes: Text[10,12] value="  "
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<div><pre>  </pre></div>
```

## prints {"mode":"minify","removeEmptyElements":true,"collapseWhitespace":"all"}: code

```
<div><pre>  </pre></div>
```
