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
        attributes: Attribute[3,28] name="style" value="  color : red ;  " name[3,8] value[10,27]
        childNodes: Text[29,30] value="x"
```

## parses: errors

```
warning[0,29]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p style="  color : red ;  ">x</p>
```

## prints {"mode":"minify"}: code

```
<p style="  color : red ;  ">x
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"css/block-contents":"color:red"}}}: code

```
<p style=color:red>x
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<p style="  color : red ;  ">x
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/block-contents:"  color : red ;  "
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"css/block-contents":"content:\"a\" b"}}}: code

```
<p style='content:"a" b'>x
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"css/block-contents":"  color : red ;  /*# sourceMappingURL=data:application/json;base64,e30= */"}}}: code

```
<p style="  color : red ;  /*# sourceMappingURL=data:application/json;base64,e30= */">x
```
