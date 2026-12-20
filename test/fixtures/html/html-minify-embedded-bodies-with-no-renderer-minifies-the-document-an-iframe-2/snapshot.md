## tokenizes: tokens

```
comment[0,10|4,7|0,4]<!-- open[10,13|11,12] text[13,14] close[14,18|16,17] end=18
```

## parses: tree

```
Document[0,18]
  childNodes[0]: Comment[0,10] value=" x "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[10,18] name="p" name[11,12] content[13,14] startTag[10,13] endTag[14,18]
        childNodes: Text[13,14] value="a"
```

## parses: errors

```
warning[10,13]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<!-- x --><p>a</p>
```

## prints {"mode":"minify"}: code

```
<p>a
```
