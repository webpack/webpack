## tokenizes: tokens

```
attr[3,8|10,41|9,10|41,42]" open[0,43|1,2] text[43,44] close[44,48|46,47] end=48
```

## parses: tree

```
Document[0,48]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,48] name="p" name[1,2] content[43,44] startTag[0,43] endTag[44,48]
        attributes: Attribute[3,42] name="style" value="background:red};background:blue" name[3,8] value[10,41]
        childNodes: Text[43,44] value="x"
```

## parses: errors

```
warning[0,43]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p style="background:red};background:blue">x</p>
```

## prints {"mode":"minify"}: code

```
<p style=background:red};background:blue>x
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<p style=background:red};background:blue>x
```
