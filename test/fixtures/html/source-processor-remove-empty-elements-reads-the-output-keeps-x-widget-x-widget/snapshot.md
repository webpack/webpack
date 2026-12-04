## tokenizes: tokens

```
open[0,10|1,9] close[10,21|12,20] end=21
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="x-widget" name[1,9] content[10,10] startTag[0,10] endTag[10,21]
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<x-widget></x-widget>
```

## prints {"mode":"minify","removeEmptyElements":true}: code

```
<x-widget></x-widget>
```
