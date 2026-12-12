## tokenizes: tokens

```
text[0,4] end=4
```

## parses: tree

```
Document[0,4]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[1,4] value="foo"
```

## parses: errors

```
warning[1,4]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
foo
```

## prints {"mode":"copy"}: code

```
 foo
```
