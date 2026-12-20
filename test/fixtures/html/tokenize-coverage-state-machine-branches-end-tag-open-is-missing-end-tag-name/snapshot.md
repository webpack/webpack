## tokenizes: tokens

```
warning[3,4]:missing-end-tag-name text[0,1] text[4,5] end=5
```

## parses: tree

```
Document[0,5]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,5] value="ab"
```

## parses: errors

```
warning[3,4]:missing-end-tag-name warning[0,1]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
ab
```

## prints {"mode":"copy"}: code

```
a</>b
```
