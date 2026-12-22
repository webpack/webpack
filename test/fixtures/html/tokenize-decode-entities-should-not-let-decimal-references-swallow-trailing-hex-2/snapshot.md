## tokenizes: tokens

```
warning[3,4]:missing-semicolon-after-character-reference warning[0,3]:control-character-reference text[0,4] end=4
```

## parses: tree

```
Document[0,4]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,4] value="\u0001f"
```

## parses: errors

```
warning[3,4]:missing-semicolon-after-character-reference warning[0,3]:control-character-reference warning[0,4]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
\u0001f
```

## prints {"mode":"copy"}: code

```
&#1f
```

## parses {"entry":"decodeEntities"}: answer

```
{"text":"\u0001f","map":[0,3,4]}
```

## parses {"entry":"decodeEntities","options":{"isAttribute":true}}: answer

```
{"text":"\u0001f","map":[0,3,4]}
```
