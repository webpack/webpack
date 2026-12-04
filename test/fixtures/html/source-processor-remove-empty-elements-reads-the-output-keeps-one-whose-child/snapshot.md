## tokenizes: tokens

```
open[0,5|1,4] open[5,13|6,12] close[13,22|15,21] close[22,28|24,27] end=28
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,28] name="div" name[1,4] content[5,22] startTag[0,5] endTag[22,28]
        childNodes: Element[5,22] name="canvas" name[6,12] content[13,13] startTag[5,13] endTag[13,22]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<div><canvas></canvas></div>
```

## prints {"mode":"minify","removeEmptyElements":true}: code

```
<div><canvas></canvas></div>
```
