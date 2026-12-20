## tokenizes: tokens

```
attr[3,8|10,17|9,10|17,18]" open[0,19|1,2] text[19,20] close[20,24|22,23] end=24
```

## parses: tree

```
Document[0,24]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,24] name="p" name[1,2] content[19,20] startTag[0,19] endTag[20,24]
        attributes: Attribute[3,18] name="style" value="/* c */" name[3,8] value[10,17]
        childNodes: Text[19,20] value="x"
```

## parses: errors

```
warning[0,19]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p style="/* c */">x</p>
```

## prints {"mode":"minify"}: code

```
<p style="/* c */">x
```

## prints {"mode":"minify","mergeStyles":true,"renderEmbeddedSource":"builtin"}: code

```
<p style>x
```
