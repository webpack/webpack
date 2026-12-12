## tokenizes: tokens

```
error[13,13]:eof-in-tag attr[5,10|12,13|11,12]" open[0,13|1,4] end=13
```

## parses: tree

```
Document[0,13]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
error[13,13]:eof-in-tag warning[13,13]:expected-doctype-but-got-eof
```

## prints {"mode":"copy"}: code

```
<div class="x
```
