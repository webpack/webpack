## tokenizes: tokens

```
open[0,5|1,4] open[5,11|6,10] text[11,12] close[12,19|14,18] close[19,25|21,24] end=25
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,25] name="div" name[1,4] content[5,19] startTag[0,5] endTag[19,25]
        childNodes: Element[5,19] name="span" name[6,10] content[11,12] startTag[5,11] endTag[12,19]
          childNodes: Text[11,12] value="x"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<div><span>x</span></div>
```

## prints {"mode":"minify","removeEmptyElements":true}: code

```
<div><span>x</span></div>
```
