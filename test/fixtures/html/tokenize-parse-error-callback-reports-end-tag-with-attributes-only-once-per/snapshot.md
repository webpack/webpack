## tokenizes: tokens

```
open[0,5|1,4] attr[11,12|-1,-1] attr[13,14|-1,-1] attr[15,16|18,19|17,18|19,20]" warning[5,21]:end-tag-with-attributes close[5,21|7,10] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="div" name[1,4] content[5,21] startTag[0,5]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[5,21]:end-tag-with-attributes
```

## prints {"mode":"beautify"}: code

```
<div></div>
```

## prints {"mode":"copy"}: code

```
<div></div a b c="x">
```
