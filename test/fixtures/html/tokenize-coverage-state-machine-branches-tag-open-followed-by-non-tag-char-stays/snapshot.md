## tokenizes: tokens

```
warning[2,3]:invalid-first-character-of-tag-name text[0,4] end=4
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,4] value="a< b"
```

## parses: errors

```
warning[2,3]:invalid-first-character-of-tag-name warning[0,4]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
a< b
```
