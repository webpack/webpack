## tokenizes: tokens

```
attr[5,14|16,22|15,16|22,23]" open[0,24|1,4] end=24
```

## parses: tree

```
Document[0,24]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,24] name="div" name[1,4] content[24,24] startTag[0,24]
        attributes: Attribute[5,23] name="inputmode" value="search" name[5,14] value[16,22]
```

## parses: errors

```
warning[0,24]:expected-doctype-but-got-start-tag warning[24,24]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div inputmode="search"></div>
```

## prints {"mode":"minify"}: code

```
<div inputmode=search></div>
```

## prints {"mode":"copy"}: code

```
<div inputmode="search">
```
