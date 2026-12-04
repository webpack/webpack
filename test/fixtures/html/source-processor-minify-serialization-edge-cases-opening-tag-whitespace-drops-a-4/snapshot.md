## tokenizes: tokens

```
attr[7,8|-1,-1] warning[9,10]:unexpected-solidus-in-tag attr[9,10|-1,-1] open[0,11|1,6] end=11
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,11] name="input" selfClosing name[1,6] content[11,11] startTag[0,11]
        attributes[0]: Attribute[7,8] name="a" name[7,8]
        attributes[1]: Attribute[9,10] name="b" name[9,10]
```

## parses: errors

```
warning[9,10]:unexpected-solidus-in-tag warning[0,11]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<input a/b>
```

## prints {"mode":"minify","removeRedundantAttributes":"all"}: code

```
<input a/b>
```
