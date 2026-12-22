## tokenizes: tokens

```
warning[5,6]:missing-semicolon-after-character-reference text[0,5] end=5
```

## parses: tree

```
Document[0,5]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,5] value="©"
```

## parses: errors

```
warning[5,6]:missing-semicolon-after-character-reference warning[0,5]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
©
```

## prints {"mode":"copy"}: code

```
&copy
```

## parses {"entry":"decodeEntities"}: answer

```
{"text":"©","map":[0,5]}
```

## parses {"entry":"decodeEntities","options":{"isAttribute":true}}: answer

```
{"text":"©","map":[0,5]}
```
