## tokenizes: tokens

```
comment[0,15|4,12|0,4]<!-- open[15,18|16,17] text[18,19] close[19,23|21,22] end=23
```

## parses: tree

```
Document[0,23]
  childNodes[0]: Comment[0,15] value="! inner "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,23] name="p" name[16,17] content[18,19] startTag[15,18] endTag[19,23]
        childNodes: Text[18,19] value="x"
```

## parses: errors

```
warning[15,18]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<!--! inner --><p>x</p>
```

## prints {"mode":"minify"}: code

```
<p>x
```
