## tokenizes: tokens

```
open[0,3|1,2] open[3,10|4,9] close[10,14|12,13] end=14
```

## parses: tree

```
Document[0,14]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,14] name="p" name[1,2] content[3,10] startTag[0,3] endTag[10,14]
        childNodes: Element[3,10] name="img" selfClosing name[4,9] content[10,10]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[3,10]:unexpected-start-tag-treated-as
```

## prints {"mode":"beautify"}: code

```
<p><img /></p>
```

## prints {"mode":"minify"}: code

```
<p><img>
```

## prints {"mode":"copy"}: code

```
<p><image></p>
```
