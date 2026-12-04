## tokenizes: tokens

```
attr[6,12|14,23|13,14|23,24]" open[0,25|1,5] close[25,32|27,31] end=32
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,25] name="form" name[1,5] content[25,25] startTag[0,25]
        attributes: Attribute[6,24] name="action" value="  /post  " name[6,12] value[14,23]
```

## parses: errors

```
warning[0,25]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<form action=/post></form>
```

## prints {"mode":"minify","transforms":{"normalizeUrlAttributes":false}}: code

```
<form action="  /post  "></form>
```
