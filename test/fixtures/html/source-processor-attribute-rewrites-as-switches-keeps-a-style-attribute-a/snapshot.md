## tokenizes: tokens

```
attr[3,8|10,27|9,10|27,28]" open[0,29|1,2] text[29,30] close[30,34|32,33] end=34
```

## parses: tree

```
Document[0,34]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,34] name="p" name[1,2] content[29,30] startTag[0,29] endTag[30,34]
        attributes: Attribute[3,28] name="style" value="color:  #ff0000 ;" name[3,8] value[10,27]
        childNodes: Text[29,30] value="x"
```

## parses: errors

```
warning[0,29]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p style="color:  #ff0000 ;">x</p>
```

## prints {"mode":"minify"}: code

```
<p style="color:  #ff0000 ;">x
```

## prints {"mode":"minify","renderEmbeddedSource":"as-written"}: code

```
<p style="color:  #ff0000 ;">x
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<p style="color:  #ff0000 ;">x
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/block-contents:"color:  #ff0000 ;"
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":{"name":"as-written","async":true}}: code

```
<p style="color:  #ff0000 ;">x
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: code

```
<p style="color:  #ff0000 ;">x
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/block-contents:"color:  #ff0000 ;"
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"css/block-contents":"color:blue"},"async":true}}: code

```
<p style=color:blue>x
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"css/block-contents":"color:rgb(255 0 0)"},"async":true}}: code

```
<p style="color:rgb(255 0 0)">x
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":{"name":"decline","async":true}}: code

```
<p style="color:  #ff0000 ;">x
```

## prints {"print":"processAsync","mode":"minify","visit":true,"renderEmbeddedSource":{"name":"answers","options":{"css/block-contents":""},"async":true}}: code

```
<p style>x
```

## prints {"print":"processAsync","mode":"minify","visit":true,"renderEmbeddedSource":{"name":"answers","options":{"css/block-contents":""},"async":true}}: visits

```
Document[0,34] Element(html)[0,0] Element(head)[0,0] /Element Element(body)[0,0] Element(p)[0,34] Text[29,30] /Text /Element /Element /Element /Document
```
