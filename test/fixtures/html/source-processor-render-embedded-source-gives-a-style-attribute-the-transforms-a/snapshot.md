## tokenizes: tokens

```
attr[3,8|10,39|9,10|39,40]" open[0,41|1,2] text[41,42] close[42,46|44,45] end=46
```

## parses: tree

```
Document[0,46]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,46] name="p" name[1,2] content[41,42] startTag[0,41] endTag[42,46]
        attributes: Attribute[3,40] name="style" value="top:0;right:0;bottom:0;left:0" name[3,8] value[10,39]
        childNodes: Text[41,42] value="x"
```

## parses: errors

```
warning[0,41]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p style="top:0;right:0;bottom:0;left:0">x</p>
```

## prints {"mode":"minify"}: code

```
<p style=top:0;right:0;bottom:0;left:0>x
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<p style=inset:0>x
```
