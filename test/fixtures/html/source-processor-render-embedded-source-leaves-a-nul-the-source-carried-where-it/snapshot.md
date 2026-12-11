## tokenizes: tokens

```
open[0,10|1,9] warning[13,14]:unexpected-null-character text[10,18] close[18,29|20,28] warning[40,41]:unexpected-null-character attr[32,37|39,42|38,39|42,43]" attr[44,49|51,61|50,51|61,62]" open[29,63|30,31] text[63,64] end=64
```

## parses: tree

```
Document[0,64]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,29] name="textarea" name[1,9] content[10,18] startTag[0,10] endTag[18,29]
        childNodes: Text[10,18] value="raw�text"
      childNodes[1]: Element[29,64] name="p" name[30,31] content[63,64] startTag[29,63]
        attributes[0]: Attribute[32,43] name="title" value="a\u0000b" name[32,37] value[39,42]
        attributes[1]: Attribute[44,62] name="style" value="color: red" name[44,49] value[51,61]
        childNodes: Text[63,64] value="x"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[13,14]:unexpected-null-character warning[40,41]:unexpected-null-character
```

## prints {"mode":"beautify"}: code

```
"<textarea>raw\u0000text</textarea><p title=\"a\u0000b\" style=\"color: red\">x</p>"
```

## prints {"mode":"minify"}: code

```
"<textarea>raw\u0000text</textarea><p title=a\u0000b style=\"color: red\">x"
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"css/block-contents":"color:blue"},"async":true}}: code

```
"<textarea>raw\u0000text</textarea><p title=a\u0000b style=color:blue>x"
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: code

```
"<textarea>raw\u0000text</textarea><p title=a\u0000b style=\"color: red\">x"
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/block-contents:"color: red"
```

## prints {"mode":"copy"}: code

```
"<textarea>raw\u0000text</textarea><p title=\"a\u0000b\" style=\"color: red\">x"
```
