## tokenizes: tokens

```
open[0,3|1,2] end=3
```

## parses: tree

```
Document[0,3]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,3] name="a" name[1,2] content[3,3] startTag[0,3]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[3,3]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<a></a>
```

## prints {"mode":"copy"}: code

```
<a>
```
