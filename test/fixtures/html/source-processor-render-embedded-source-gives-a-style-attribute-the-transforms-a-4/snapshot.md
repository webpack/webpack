## tokenizes: tokens

```
attr[3,8|10,37|9,10|37,38]" open[0,39|1,2] text[39,40] close[40,44|42,43] end=44
```

## parses: tree

```
Document[0,44]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,44] name="p" name[1,2] content[39,40] startTag[0,39] endTag[40,44]
        attributes: Attribute[3,38] name="style" value="color:red;};background:blue" name[3,8] value[10,37]
        childNodes: Text[39,40] value="x"
```

## parses: errors

```
warning[0,39]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p style="color:red;};background:blue">x</p>
```

## prints {"mode":"minify"}: code

```
<p style=color:red;};background:blue>x
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<p style=color:red;background:blue>x
```
