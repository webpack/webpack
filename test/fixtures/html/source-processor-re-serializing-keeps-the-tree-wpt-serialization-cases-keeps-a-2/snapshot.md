## tokenizes: tokens

```
open[0,6|1,5] comment[6,17|10,14|6,10]<!-- close[17,24|19,23] end=24
```

## parses: tree

```
Document[0,24]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,24] name="span" name[1,5] content[6,17] startTag[0,6] endTag[17,24]
        childNodes: Comment[6,17] value="data"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<span><!--data--></span>
```

## prints {"mode":"minify"}: code

```
<span></span>
```
