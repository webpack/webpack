## tokenizes: tokens

```
attr[3,8|10,27|9,10|27,28]" attr[29,31|32,33] open[0,34|1,2] text[34,35] close[35,39|37,38] end=39
```

## parses: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,39] name="p" name[1,2] content[34,35] startTag[0,34] endTag[35,39]
        attributes[0]: Attribute[3,28] name="style" value="color:  #ff0000 ;" name[3,8] value[10,27]
        attributes[1]: Attribute[29,33] name="id" value="q" name[29,31] value[32,33]
        childNodes: Text[34,35] value="x"
```

## parses: errors

```
warning[0,34]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p style="color:  #ff0000 ;" id="q">x</p>
```

## prints {"mode":"minify"}: code

```
<p style="color:  #ff0000 ;" id=q>x
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":{"name":"as-written","async":true}}: code

```
<p style="color:  #ff0000 ;" id=q>x
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: code

```
<p style="color:  #ff0000 ;" id=q>x
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/block-contents:"color:  #ff0000 ;"
```

## prints {"mode":"copy"}: code

```
<p style="color:  #ff0000 ;" id=q>x</p>
```
