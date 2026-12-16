## tokenizes: tokens

```
attr[7,10|12,19|11,12|19,20]" open[0,21|1,6] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="img" selfClosing name[1,6] content[21,21]
        attributes: Attribute[7,20] name="src" value="a&b" name[7,10] value[12,19]
```

## parses: errors

```
warning[0,21]:expected-doctype-but-got-start-tag warning[0,21]:unexpected-start-tag-treated-as
```

## prints {"mode":"beautify"}: code

```
<img src="a&amp;b" />
```

## prints {"mode":"minify"}: code

```
<img src=a&b>
```

## prints {"mode":"copy"}: code

```
<image src="a&amp;b">
```
