## tokenizes: tokens

```
attr[3,8|10,25|9,10|25,26]" open[0,27|1,2] text[27,28] close[28,32|30,31] end=32
```

## parses: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,32] name="p" name[1,2] content[27,28] startTag[0,27] endTag[28,32]
        attributes: Attribute[3,26] name="style" value="  color : red  " name[3,8] value[10,25]
        childNodes: Text[27,28] value="x"
```

## parses: errors

```
warning[0,27]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p style="  color : red  ">x</p>
```

## prints {"mode":"minify"}: code

```
<p style="  color : red  ">x
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"css/block-contents":"color:red"},"async":true}}: code

```
<p style=color:red>x
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: code

```
<p style="  color : red  ">x
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/block-contents:"  color : red  "
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"css/block-contents":"content:\"a b\""},"async":true}}: code

```
<p style='content:"a b"'>x
```
