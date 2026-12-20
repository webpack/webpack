## tokenizes: tokens

```
attr[8,18|20,23|19,20|23,24]" open[0,25|1,7] end=25
```

## parses: tree

```
Document[0,25]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,25] name="button" name[1,7] content[25,25] startTag[0,25]
        attributes: Attribute[8,24] name="formmethod" value="get" name[8,18] value[20,23]
```

## parses: errors

```
warning[0,25]:expected-doctype-but-got-start-tag warning[25,25]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<button formmethod="get"></button>
```

## prints {"mode":"minify"}: code

```
<button formmethod=get></button>
```

## prints {"mode":"copy"}: code

```
<button formmethod="get">
```
