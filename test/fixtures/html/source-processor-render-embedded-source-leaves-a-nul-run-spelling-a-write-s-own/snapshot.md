## tokenizes: tokens

```
open[0,10|1,9] warning[10,11]:unexpected-null-character warning[14,15]:unexpected-null-character warning[15,16]:unexpected-null-character warning[17,18]:unexpected-null-character text[10,18] close[18,29|20,28] attr[32,37|39,49|38,39|49,50]" open[29,51|30,31] text[51,52] end=52
```

## parses: tree

```
Document[0,52]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,29] name="textarea" name[1,9] content[10,18] startTag[0,10] endTag[18,29]
        childNodes: Text[10,18] value="�0:0��0�"
      childNodes[1]: Element[29,52] name="p" name[30,31] content[51,52] startTag[29,51]
        attributes: Attribute[32,50] name="style" value="color: red" name[32,37] value[39,49]
        childNodes: Text[51,52] value="x"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[10,11]:unexpected-null-character warning[14,15]:unexpected-null-character warning[15,16]:unexpected-null-character warning[17,18]:unexpected-null-character
```

## prints {"mode":"beautify"}: code

```
"<textarea>\u00000:0\u0000\u00000\u0000</textarea><p style=\"color: red\">x</p>"
```

## prints {"mode":"minify"}: code

```
"<textarea>\u00000:0\u0000\u00000\u0000</textarea><p style=\"color: red\">x"
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"css/block-contents":"color:blue"},"async":true}}: code

```
"<textarea>\u00000:0\u0000\u00000\u0000</textarea><p style=color:blue>x"
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: code

```
"<textarea>\u00000:0\u0000\u00000\u0000</textarea><p style=\"color: red\">x"
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/block-contents:"color: red"
```

## prints {"mode":"copy"}: code

```
"<textarea>\u00000:0\u0000\u00000\u0000</textarea><p style=\"color: red\">x"
```
