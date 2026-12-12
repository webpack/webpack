## tokenizes: tokens

```
attr[5,8|10,13|9,10|13,14]" open[0,15|1,4] end=15
```

## parses: tree

```
Document[0,15]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,15] name="div" name[1,4] content[15,15] startTag[0,15]
        attributes: Attribute[5,14] name="dir" value="ltr" name[5,8] value[10,13]
```

## parses: errors

```
warning[0,15]:expected-doctype-but-got-start-tag warning[15,15]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div dir="ltr"></div>
```

## prints {"mode":"minify"}: code

```
<div dir=ltr></div>
```

## prints {"mode":"copy"}: code

```
<div dir="ltr">
```
