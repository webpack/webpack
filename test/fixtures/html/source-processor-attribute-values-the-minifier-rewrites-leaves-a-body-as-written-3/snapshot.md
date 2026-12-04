## tokenizes: tokens

```
attr[3,8|10,15|9,10|15,16]' open[0,17|1,2] text[17,18] end=18
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,18] name="p" name[1,2] content[17,18] startTag[0,17]
        attributes: Attribute[3,16] name="style" value="a : b" name[3,8] value[10,15]
        childNodes: Text[17,18] value="x"
```

## parses: errors

```
warning[0,17]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<p style='a : b'>x
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin","check":{"fixture":"printed"}}: code

```
<p style=a:b>x
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin","check":{"fixture":"printed"}}: check

```
{"asserted":["<p style=a:b>x"]}
```
