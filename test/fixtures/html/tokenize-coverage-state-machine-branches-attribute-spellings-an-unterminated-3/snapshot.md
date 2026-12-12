## tokenizes: tokens

```
error[7,7]:eof-in-tag attr[5,6|-1,-1] open[0,7|1,4] end=7
```

## parses: tree

```
Document[0,7]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
error[7,7]:eof-in-tag warning[7,7]:expected-doctype-but-got-eof
```

## prints {"mode":"copy"}: code

```
<div a=
```
