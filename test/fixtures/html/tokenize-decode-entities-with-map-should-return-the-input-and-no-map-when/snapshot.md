## tokenizes: tokens

```
warning[4,5]:missing-semicolon-after-character-reference text[0,6] end=6
```

## parses: tree

```
Document[0,6]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,6] value="&=1"
```

## parses: errors

```
warning[4,5]:missing-semicolon-after-character-reference warning[0,6]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
&amp=1
```

## prints {"mode":"minify"}: code

```
&=1
```

## parses {"entry":"decodeEntities"}: answer

```
{"text":"&=1","map":[0,4,5,6]}
```

## parses {"entry":"decodeEntities","options":{"isAttribute":true}}: answer

```
{"text":"&amp=1"}
```
