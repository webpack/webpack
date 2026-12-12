## tokenizes: tokens

```
attr[4,5|6,7] error[8,8]:eof-in-tag close[0,8|2,3] end=8
```

## parses: tree

```
Document[0,8]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
error[8,8]:eof-in-tag warning[8,8]:expected-doctype-but-got-eof
```

## prints {"mode":"copy"}: code

```
</a b=1 
```
