## tokenizes: tokens

```
attr[3,8|10,24|9,10|24,25]" open[0,26|1,2] attr[29,34|36,50|35,36|50,51]" open[26,52|27,28] end=52
```

## parses: tree

```
Document[0,52]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,52] name="p" name[1,2] content[26,52] startTag[0,26]
        attributes: Attribute[3,25] name="style" value="color: #ff0000" name[3,8] value[10,24]
        childNodes: Element[26,52] name="b" name[27,28] content[52,52] startTag[26,52]
          attributes: Attribute[29,51] name="style" value="color: #ff0000" name[29,34] value[36,50]
```

## parses: errors

```
warning[0,26]:expected-doctype-but-got-start-tag warning[52,52]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<p style="color: #ff0000"><b style="color: #ff0000"></b></p>
```

## prints {"mode":"minify"}: code

```
<p style="color: #ff0000"><b style="color: #ff0000"></b>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<p style=color:red><b style=color:red></b>
```

## prints {"mode":"copy"}: code

```
<p style="color: #ff0000"><b style="color: #ff0000">
```
