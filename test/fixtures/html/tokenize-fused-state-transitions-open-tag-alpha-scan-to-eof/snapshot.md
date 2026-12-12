## tokenizes: tokens

```
error[2,2]:eof-in-tag open[0,2|1,2] end=2
```

## parses: tree

```
Document[0,2]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
error[2,2]:eof-in-tag warning[2,2]:expected-doctype-but-got-eof
```

## prints {"mode":"copy"}: code

```
<a
```
