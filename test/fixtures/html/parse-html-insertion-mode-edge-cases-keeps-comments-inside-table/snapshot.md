## tokenizes: tokens

```
open[0,7|1,6] comment[7,15|11,12|7,11]<!-- close[15,23|17,22] end=23
```

## parses: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,23] name="table" name[1,6] content[7,15] startTag[0,7] endTag[15,23]
        childNodes: Comment[7,15] value="c"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<table><!--c--></table>
```

## prints {"mode":"minify"}: code

```
<table></table>
```
