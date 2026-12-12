## tokenizes: tokens

```
error[4,4]:eof-in-tag open[0,4|1,4] end=4
```

## parses: tree

```
Document[0,4]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
error[4,4]:eof-in-tag warning[4,4]:expected-doctype-but-got-eof
```

## prints {"mode":"copy"}: code

```
<abc
```
