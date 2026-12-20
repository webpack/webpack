## tokenizes: tokens

```
attr[7,8|-1,-1] warning[9,10]:unexpected-solidus-in-tag attr[9,13|14,18] attr[19,20|-1,-1] open[0,21|1,6] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="input" selfClosing name[1,6] content[21,21] startTag[0,21]
        attributes[0]: Attribute[7,8] name="a" name[7,8]
        attributes[1]: Attribute[9,18] name="type" value="text" name[9,13] value[14,18]
        attributes[2]: Attribute[19,20] name="b" name[19,20]
```

## parses: errors

```
warning[9,10]:unexpected-solidus-in-tag warning[0,21]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input a/type=text b>
```

## prints {"mode":"minify","removeRedundantAttributes":"all"}: code

```
<input a b>
```
