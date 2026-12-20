## tokenizes: tokens

```
open[0,3|1,2] error[6,6]:eof-in-tag close[3,6|5,6] end=6
```

## parses: tree

```
Document[0,6]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,6] name="a" name[1,2] content[3,6] startTag[0,3]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag error[6,6]:eof-in-tag warning[6,6]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<a></a>
```

## prints {"mode":"copy"}: code

```
<a></a
```
