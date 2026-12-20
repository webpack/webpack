## tokenizes: tokens

```
open[0,3|1,2] text[3,4] comment[4,14|8,11|4,8]<!-- close[14,18|16,17] end=18
```

## parses: tree

```
Document[0,18]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,18] name="p" name[1,2] content[3,14] startTag[0,3] endTag[14,18]
        childNodes[0]: Text[3,4] value="a"
        childNodes[1]: Comment[4,14] value=" c "
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p>a<!-- c --></p>
```

## prints {"mode":"minify"}: code

```
<p>a
```
