## tokenizes: tokens

```
open[0,3|1,2] doctype[3,15|13,14|-1,-1|-1,-1|-1,-1] end=15
```

## parses: tree

```
Document[0,15]
  childNodes: Element[0,15] name="a" name[1,2] content[3,15] startTag[0,3]
    childNodes: Doctype[3,15] name="a"
```

## prints {"mode":"beautify"}: code

```
<a><!DOCTYPE a></a>
```

## prints {"mode":"copy"}: code

```
<a><!DOCTYPE a>
```
