## tokenizes: tokens

```
attr[3,8|10,24|9,10|24,25]" open[0,26|1,2] text[26,27] close[27,31|29,30] end=31
```

## parses: tree

```
Document[0,31]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,31] name="p" name[1,2] content[26,27] startTag[0,26] endTag[27,31]
        attributes: Attribute[3,25] name="style" value="color:red" name[3,8] value[10,24]
        childNodes: Text[26,27] value="x"
```

## parses: errors

```
warning[0,26]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p style="color&#x3a;red">x</p>
```

## prints {"mode":"minify"}: code

```
<p style=color:red>x
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"css/block-contents":"color:blue"},"async":true}}: code

```
<p style=color:blue>x
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: code

```
<p style=color:red>x
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/block-contents:"color:red"
```
