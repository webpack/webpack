## tokenizes: tokens

```
open[0,4|1,3] open[4,8|5,7] close[8,13|10,12] close[13,18|15,17] end=18
```

## parses: tree

```
Document[0,18]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,18] name="ul" name[1,3] content[4,13] startTag[0,4] endTag[13,18]
        childNodes: Element[4,13] name="li" name[5,7] content[8,8] startTag[4,8] endTag[8,13]
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<ul><li></li></ul>
```

## prints {"mode":"minify"}: code

```
<ul><li></ul>
```

## prints {"mode":"minify","removeEmptyElements":true}: code

```
<ul><li></ul>
```
