## tokenizes: tokens

```
error[3,3]:eof-in-tag close[0,3|2,3] end=3
```

## parses: tree

```
Document[0,3]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
error[3,3]:eof-in-tag warning[3,3]:expected-doctype-but-got-eof
```

## prints {"mode":"copy"}: code

```
</x
```
