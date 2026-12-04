## tokenizes: tokens

```
text[0,10] end=10
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,10] value="FOO&&&>BAR"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-chars
```

## prints {"mode":"minify"}: code

```
FOO&&&>BAR
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,10] value="FOO&&&>BAR"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,10]:expected-doctype-but-got-chars
```
