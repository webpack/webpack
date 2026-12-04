## tokenizes: tokens

```
open[0,5|1,4] open[5,13|6,12] text[13,14] close[14,23|16,22] close[23,29|25,28] end=29
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,29] name="div" name[1,4] content[5,23] startTag[0,5] endTag[23,29]
        childNodes: Element[5,23] name="script" name[6,12] content[13,14] startTag[5,13] endTag[14,23]
          childNodes: Text[13,14] value=" "
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<div><script> </script></div>
```

## prints {"mode":"minify","removeEmptyElements":true,"collapseWhitespace":"all"}: code

```
<div><script> </script></div>
```
