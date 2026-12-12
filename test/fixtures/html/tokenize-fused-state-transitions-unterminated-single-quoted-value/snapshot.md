## tokenizes: tokens

```
error[6,6]:eof-in-tag attr[3,4|6,6|5,6]' open[0,6|1,2] end=6
```

## parses: tree

```
Document[0,6]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
error[6,6]:eof-in-tag warning[6,6]:expected-doctype-but-got-eof
```

## prints {"mode":"copy"}: code

```
<a b='
```
