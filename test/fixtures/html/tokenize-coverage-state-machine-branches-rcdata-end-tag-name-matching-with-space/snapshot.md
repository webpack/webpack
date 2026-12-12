## tokenizes: tokens

```
open[0,7|1,6] text[7,8] attr[16,19|-1,-1] warning[8,20]:end-tag-with-attributes close[8,20|10,15] end=20
```

## parses: tree

```
Document[0,20]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,20] name="title" name[1,6] content[7,20] startTag[0,7]
        childNodes: Text[7,8] value="a"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[8,20]:end-tag-with-attributes
```

## prints {"mode":"beautify"}: code

```
<title>a</title>
```

## prints {"mode":"copy"}: code

```
<title>a</title foo>
```
