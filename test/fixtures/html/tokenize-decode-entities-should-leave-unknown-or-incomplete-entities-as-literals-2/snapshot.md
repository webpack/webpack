## tokenizes: tokens

```
warning[2,3]:absence-of-digits-in-numeric-character-reference text[0,3] end=3
```

## parses: tree

```
Document[0,3]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,3] value="&#;"
```

## parses: errors

```
warning[2,3]:absence-of-digits-in-numeric-character-reference warning[0,3]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
&#;
```

## parses {"entry":"decodeEntities"}: answer

```
{"text":"&#;"}
```

## parses {"entry":"decodeEntities","options":{"isAttribute":true}}: answer

```
{"text":"&#;"}
```
