## tokenizes: tokens

```
error[11,11]:eof-in-tag attr[5,11|-1,-1] open[0,11|1,4] end=11
```

## parses: tree

```
Document[0,11]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
error[11,11]:eof-in-tag warning[11,11]:expected-doctype-but-got-eof
```

## prints {"mode":"copy"}: code

```
<div data-x
```
