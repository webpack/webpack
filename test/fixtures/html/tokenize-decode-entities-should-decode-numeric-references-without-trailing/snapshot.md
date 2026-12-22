## tokenizes: tokens

```
warning[4,4]:missing-semicolon-after-character-reference text[0,4] end=4
```

## parses: tree

```
Document[0,4]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,4] value="A"
```

## parses: errors

```
warning[4,4]:missing-semicolon-after-character-reference warning[0,4]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
A
```

## prints {"mode":"copy"}: code

```
&#65
```

## parses {"entry":"decodeEntities"}: answer

```
{"text":"A","map":[0,4]}
```

## parses {"entry":"decodeEntities","options":{"isAttribute":true}}: answer

```
{"text":"A","map":[0,4]}
```
