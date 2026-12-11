## tokenizes: tokens

```
open[0,11|1,10] open[11,14|12,13] close[14,18|16,17] close[18,30|20,29] end=30
```

## parses: tree

```
Document[0,30]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="my-widget" name[1,10] content[11,18] startTag[0,11] endTag[18,30]
        childNodes: Element[11,18] name="b" name[12,13] content[14,14] startTag[11,14] endTag[14,18]
```

## parses: errors

```
warning[0,11]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<my-widget><b></b></my-widget>
```
