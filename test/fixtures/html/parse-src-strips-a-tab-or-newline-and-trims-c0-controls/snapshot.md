## tokenizes: tokens

```
text[0,9] end=9
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,9] value="\u0001a\t.p\nng\u001f"
```

## parses: errors

```
warning[0,9]:expected-doctype-but-got-chars
```

## parses {"entry":"parseSrc"}: answer

```
[["a.png",1,8]]
```

## prints {"mode":"beautify"}: code

```
"\u0001a\t.p\nng\u001f"
```
