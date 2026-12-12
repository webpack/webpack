## tokenizes: tokens

```
open[0,5|1,4] attr[11,14|-1,-1] warning[5,15]:end-tag-with-attributes close[5,15|7,10] end=15
```

## parses: tree

```
Document[0,15]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,15] name="div" name[1,4] content[5,15] startTag[0,5]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[5,15]:end-tag-with-attributes
```

## prints {"mode":"beautify"}: code

```
<div></div>
```

## prints {"mode":"copy"}: code

```
<div></div foo>
```
