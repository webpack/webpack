## tokenizes: tokens

```
open[0,3|1,2] text[3,4] open[4,10|5,9] close[10,17|12,16] end=17
```

## parses: tree

```
Document[0,17]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,4] name="p" name[1,2] content[3,4] startTag[0,3]
        childNodes: Text[3,4] value="x"
      childNodes[1]: Element[4,10] name="form" name[5,9] content[10,10] startTag[4,10]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p>x</p><form></form>
```

## prints {"mode":"minify"}: code

```
<p>x<form></form>
```

## prints {"mode":"minify","removeEmptyElements":true}: code

```
<p>x<form></form>
```

## prints {"mode":"copy"}: code

```
<p>x<form></form>
```
