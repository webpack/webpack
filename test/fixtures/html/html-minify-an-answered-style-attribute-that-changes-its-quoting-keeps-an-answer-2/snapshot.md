## tokenizes: tokens

```
attr[3,8|10,20|9,10|20,21]" open[0,22|1,2] text[22,23] close[23,27|25,26] end=27
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,27] name="p" name[1,2] content[22,23] startTag[0,22] endTag[23,27]
        attributes: Attribute[3,21] name="style" value="color: red" name[3,8] value[10,20]
        childNodes: Text[22,23] value="x"
```

## parses: errors

```
warning[0,22]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<p style="color: red">x
```

## prints {"print":"htmlMinify","renderEmbeddedSource":{"name":"answers","options":{"css/block-contents":"margin:0 auto"}}}: code

```
<p style="margin:0 auto">x
```

## prints {"print":"htmlMinify","renderEmbeddedSource":"offers"}: code

```
<p style=color:red>x
```

## prints {"print":"htmlMinify","renderEmbeddedSource":"offers"}: offers

```
css/block-contents:"color: red"
```
