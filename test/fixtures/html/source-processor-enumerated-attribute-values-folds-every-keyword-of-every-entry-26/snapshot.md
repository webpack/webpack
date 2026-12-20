## tokenizes: tokens

```
attr[5,8|10,14|9,10|14,15]" open[0,16|1,4] end=16
```

## parses: tree

```
Document[0,16]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,16] name="div" name[1,4] content[16,16] startTag[0,16]
        attributes: Attribute[5,15] name="dir" value="auto" name[5,8] value[10,14]
```

## parses: errors

```
warning[0,16]:expected-doctype-but-got-start-tag warning[16,16]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div dir="auto"></div>
```

## prints {"mode":"minify"}: code

```
<div dir=auto></div>
```

## prints {"mode":"copy"}: code

```
<div dir="auto">
```
