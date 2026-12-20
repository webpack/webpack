## tokenizes: tokens

```
close[0,6|2,5] end=6
```

## parses: tree

```
Document[0,6]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-end-tag warning[0,6]:unexpected-end-tag-before-html
```

## prints {"mode":"copy"}: code

```
</div>
```
