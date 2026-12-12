## tokenizes: tokens

```
open[0,8|1,7] text[8,9] open[9,17|10,16] text[17,18] end=18
```

## parses: tree

```
Document[0,18]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,9] name="button" name[1,7] content[8,9] startTag[0,8]
        childNodes: Text[8,9] value="a"
      childNodes[1]: Element[9,18] name="button" name[10,16] content[17,18] startTag[9,17]
        childNodes: Text[17,18] value="b"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[9,17]:unexpected-start-tag-implies-end-tag warning[18,18]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<button>a</button><button>b</button>
```

## prints {"mode":"copy"}: code

```
<button>a<button>b
```
