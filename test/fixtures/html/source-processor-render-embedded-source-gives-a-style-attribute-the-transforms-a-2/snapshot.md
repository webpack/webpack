## tokenizes: tokens

```
attr[3,8|10,75|9,10|75,76]" open[0,77|1,2] text[77,78] close[78,82|80,81] end=82
```

## parses: tree

```
Document[0,82]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,82] name="p" name[1,2] content[77,78] startTag[0,77] endTag[78,82]
        attributes: Attribute[3,76] name="style" value="margin-top:1px;margin-right:1px;margin-bottom:1px;margin-left:1px" name[3,8] value[10,75]
        childNodes: Text[77,78] value="x"
```

## parses: errors

```
warning[0,77]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p style="margin-top:1px;margin-right:1px;margin-bottom:1px;margin-left:1px"
  >x</p
>
```

## prints {"mode":"minify"}: code

```
<p style=margin-top:1px;margin-right:1px;margin-bottom:1px;margin-left:1px>x
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<p style=margin:1px>x
```

## prints {"mode":"copy"}: code

```
<p style="margin-top:1px;margin-right:1px;margin-bottom:1px;margin-left:1px">x</p>
```
