## tokenizes: tokens

```
attr[3,8|10,32|9,10|32,33]" open[0,34|1,2] text[34,35] close[35,39|37,38] open[39,46|40,45] text[46,72] close[72,80|74,79] end=80
```

## parses: tree

```
Document[0,80]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,39] name="p" name[1,2] content[34,35] startTag[0,34] endTag[35,39]
        attributes: Attribute[3,33] name="style" value="color:rgba(255,0,0,.5)" name[3,8] value[10,32]
        childNodes: Text[34,35] value="x"
      childNodes[1]: Element[39,80] name="style" name[40,45] content[46,72] startTag[39,46] endTag[72,80]
        childNodes: Text[46,72] value=".a{color:rgba(255,0,0,.5)}"
```

## parses: errors

```
warning[0,34]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p style="color:rgba(255,0,0,.5)">x</p><style>.a{color:rgba(255,0,0,.5)}</style>
```

## prints {"mode":"minify"}: code

```
<p style=color:rgba(255,0,0,.5)>x</p><style>.a{color:rgba(255,0,0,.5)}</style>
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"builtin","options":{"environment":{"browsers":["chrome 62"]}}}}: code

```
<p style=color:#ff000080>x</p><style>.a{color:#ff000080}</style>
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"builtin","options":{"environment":{"browsers":["chrome 50"]}}}}: code

```
<p style=color:rgba(255,0,0,.5)>x</p><style>.a{color:rgba(255,0,0,.5)}</style>
```
