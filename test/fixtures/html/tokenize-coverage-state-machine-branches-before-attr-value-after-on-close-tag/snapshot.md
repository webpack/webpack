## tokenizes: tokens

```
open[0,3|1,2] warning[11,12]:missing-attribute-value attr[7,10|11,11] warning[3,12]:end-tag-with-attributes close[3,12|5,6] end=12
```

## parses: tree

```
Document[0,12]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,12] name="a" name[1,2] content[3,12] startTag[0,3]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[11,12]:missing-attribute-value warning[3,12]:end-tag-with-attributes
```

## prints {"mode":"beautify"}: code

```
<a></a>
```

## prints {"mode":"copy"}: code

```
<a></a foo=>
```
