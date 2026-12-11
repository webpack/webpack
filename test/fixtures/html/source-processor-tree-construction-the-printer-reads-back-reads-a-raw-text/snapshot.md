## tokenizes: tokens

```
text[0,1] close[1,9|3,8] warning[9,10]:unexpected-null-character text[9,11] end=11
```

## parses: tree

```
Document[0,11]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,11] value="ab"
```

## parses: errors

```
warning[0,1]:expected-doctype-but-got-chars warning[1,9]:unexpected-end-tag warning[9,10]:unexpected-null-character warning[9,10]:invalid-codepoint
```

## prints {"mode":"beautify"}: code

```
ab
```

## prints {"mode":"minify","fragmentContext":"style"}: code

```
"a</style>\u0000b"
```

## prints {"mode":"copy"}: code

```
"a</style>\u0000b"
```
