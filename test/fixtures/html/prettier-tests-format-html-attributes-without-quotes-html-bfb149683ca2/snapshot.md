## tokenizes: tokens

```
attr[3,8|9,14] open[0,15|1,2] text[15,21] close[21,25|23,24] text[25,26] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,25] name="p" name[1,2] content[15,21] startTag[0,15] endTag[21,25]
        attributes: Attribute[3,14] name="title" value="Title" name[3,8] value[9,14]
        childNodes: Text[15,21] value="String"
      childNodes[1]: Text[25,26] value="\n"
```

## parses: errors

```
warning[0,15]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p title="Title">String</p>

```

## prints {"mode":"minify"}: code

```
<p title=Title>String</p>

```

## prints {"mode":"copy"}: code

```
<p title=Title>String</p>

```
