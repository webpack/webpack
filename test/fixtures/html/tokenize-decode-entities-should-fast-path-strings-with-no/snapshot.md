## tokenizes: tokens

```
text[0,10] end=10
```

## parses: tree

```
Document[0,10]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,10] value="plain text"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
plain text
```

## parses {"entry":"decodeEntities"}: answer

```
{"text":"plain text"}
```

## parses {"entry":"decodeEntities","options":{"isAttribute":true}}: answer

```
{"text":"plain text"}
```
