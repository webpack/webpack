## tokenizes: tokens

```
attr[3,8|10,44|9,10|44,45]" open[0,46|1,2] text[46,47] close[47,51|49,50] end=51
```

## parses: tree

```
Document[0,51]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,51] name="p" name[1,2] content[46,47] startTag[0,46] endTag[47,51]
        attributes: Attribute[3,45] name="style" value="  color : #ff0000 ; margin : 0px  " name[3,8] value[10,44]
        childNodes: Text[46,47] value="x"
```

## parses: errors

```
warning[0,46]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p style="  color : #ff0000 ; margin : 0px  ">x</p>
```

## prints {"mode":"minify"}: code

```
<p style="  color : #ff0000 ; margin : 0px  ">x
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":{"name":"decline","async":true}}: code

```
<p style="  color : #ff0000 ; margin : 0px  ">x
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: code

```
<p style="  color : #ff0000 ; margin : 0px  ">x
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/block-contents:"  color : #ff0000 ; margin : 0px  "
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<p style=color:red;margin:0>x
```
