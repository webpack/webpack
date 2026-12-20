## tokenizes: tokens

```
attr[6,7|-1,-1] warning[8,9]:unexpected-solidus-in-tag attr[8,14|15,18] open[0,19|1,5] text[19,20] close[20,27|22,26] end=27
```

## parses: tree

```
Document[0,27]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,19] name="form" name[1,5] content[19,19] startTag[0,19]
        attributes[0]: Attribute[6,7] name="a" name[6,7]
        attributes[1]: Attribute[8,18] name="method" value="get" name[8,14] value[15,18]
        childNodes: Text[19,20] value="x"
```

## parses: errors

```
warning[8,9]:unexpected-solidus-in-tag warning[0,19]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<form a/method=get>x</form>
```

## prints {"mode":"minify","removeRedundantAttributes":"all"}: code

```
<form a>x</form>
```
