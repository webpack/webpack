## tokenizes: tokens

```
error[32,32]:eof-in-tag attr[5,10|12,32|11,12]" open[0,32|1,4] end=32
```

## parses: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
error[32,32]:eof-in-tag warning[32,32]:expected-doctype-but-got-eof
```

## prints {"mode":"copy"}: code

```
<div title="<meta charset=utf-8>
```

## parses {"entry":"declaresUtf8"}: answer

```
false
```
