## tokenizes: tokens

```
open[0,4|1,3] text[4,5] open[5,9|6,8] text[9,10] end=10
```

## parses: tree

```
Document[0,10]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,5] name="h1" name[1,3] content[4,5] startTag[0,4]
        childNodes: Text[4,5] value="a"
      childNodes[1]: Element[5,10] name="h2" name[6,8] content[9,10] startTag[5,9]
        childNodes: Text[9,10] value="b"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[5,9]:unexpected-start-tag warning[10,10]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<h1>a</h1><h2>b</h2>
```

## prints {"mode":"copy"}: code

```
<h1>a<h2>b
```
