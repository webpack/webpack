## tokenizes: tokens

```
text[0,1] close[1,9|3,8] text[9,10] end=10
```

## parses: tree

```
Document[0,10]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,10] value="ab"
```

## parses: errors

```
warning[0,1]:expected-doctype-but-got-chars warning[1,9]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
ab
```

## prints {"mode":"minify","fragmentContext":"style"}: code

```
a</style>b
```

## prints {"mode":"copy"}: code

```
a</style>b
```
