## tokenizes: tokens

```
error[9,9]:eof-in-tag attr[5,6|8,9|7,8]' open[0,9|1,4] end=9
```

## parses: tree

```
Document[0,9]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
error[9,9]:eof-in-tag warning[9,9]:expected-doctype-but-got-eof
```

## prints {"mode":"copy"}: code

```
<div a='1
```
