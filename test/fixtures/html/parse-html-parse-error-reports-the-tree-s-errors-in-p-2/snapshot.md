## tokenizes: tokens

```
close[0,4|2,3] end=4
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
warning[0,4]:expected-doctype-but-got-end-tag warning[0,4]:unexpected-end-tag-before-html
```

## prints {"mode":"copy"}: code

```
</p>
```
