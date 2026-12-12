## tokenizes: tokens

```
attr[6,12|14,17|13,14|17,18]" open[0,19|1,5] end=19
```

## parses: tree

```
Document[0,19]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,19] name="form" name[1,5] content[19,19] startTag[0,19]
        attributes: Attribute[6,18] name="method" value="get" name[6,12] value[14,17]
```

## parses: errors

```
warning[0,19]:expected-doctype-but-got-start-tag warning[19,19]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<form method="get"></form>
```

## prints {"mode":"minify"}: code

```
<form method=get></form>
```

## prints {"mode":"copy"}: code

```
<form method="get">
```
