## tokenizes: tokens

```
attr[3,8|10,23|9,10|23,24]" open[0,25|1,2] text[25,26] close[26,30|28,29] end=30
```

## parses: tree

```
Document[0,30]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="p" name[1,2] content[25,26] startTag[0,25] endTag[26,30]
        attributes: Attribute[3,24] name="style" value="margin:0 auto" name[3,8] value[10,23]
        childNodes: Text[25,26] value="x"
```

## parses: errors

```
warning[0,25]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p style="margin:0 auto">x</p>
```

## prints {"mode":"minify"}: code

```
<p style="margin:0 auto">x
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"css/block-contents":"color:blue"},"async":true}}: code

```
<p style=color:blue>x
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: code

```
<p style="margin:0 auto">x
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/block-contents:"margin:0 auto"
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":{"name":"decline","async":true}}: code

```
<p style="margin:0 auto">x
```
