## tokenizes: tokens

```
attr[3,8|10,15|9,10|15,16]" open[0,17|1,2] text[17,18] close[18,22|20,21] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,22] name="p" name[1,2] content[17,18] startTag[0,17] endTag[18,22]
        attributes: Attribute[3,16] name="style" value=";" name[3,8] value[10,15]
        childNodes: Text[17,18] value="x"
```

## parses: errors

```
warning[0,17]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p style="&#59;">x</p>
```

## prints {"mode":"minify"}: code

```
<p style=;>x
```

## prints {"mode":"minify","mergeStyles":true,"renderEmbeddedSource":"builtin"}: code

```
<p style>x
```
