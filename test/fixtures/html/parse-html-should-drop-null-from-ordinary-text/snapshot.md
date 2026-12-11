## tokenizes: tokens

```
warning[1,2]:unexpected-null-character text[0,3] end=3
```

## parses: tree

```
Document[0,3]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,3] value="ab"
```

## parses: errors

```
warning[1,2]:unexpected-null-character warning[0,3]:expected-doctype-but-got-chars warning[1,2]:invalid-codepoint
```

## prints {"mode":"beautify"}: code

```
ab
```

## prints {"mode":"copy"}: code

```
"a\u0000b"
```
