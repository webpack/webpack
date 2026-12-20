## tokenizes: tokens

```
open[0,3|1,2] close[3,7|5,6] open[7,10|8,9] close[10,14|12,13] end=14
```

## parses: tree

```
Document[0,14]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,7] name="p" name[1,2] content[3,3] startTag[0,3] endTag[3,7]
      childNodes[1]: Element[7,14] name="p" name[8,9] content[10,10] startTag[7,10] endTag[10,14]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p></p><p></p>
```

## prints {"mode":"minify"}: code

```
<p><p>
```
