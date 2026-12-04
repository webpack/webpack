## tokenizes: tokens

```
open[0,3|1,2] close[3,7|5,6] end=7
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,7] name="q" name[1,2] content[3,3] startTag[0,3] endTag[3,7]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<q></q>
```

## prints {"mode":"minify","removeEmptyElements":true}: code

```
<q></q>
```
