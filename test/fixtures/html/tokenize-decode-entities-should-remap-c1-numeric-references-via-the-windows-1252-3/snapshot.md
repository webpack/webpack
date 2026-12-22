## tokenizes: tokens

```
warning[0,6]:control-character-reference text[0,6] end=6
```

## parses: tree

```
Document[0,6]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,6] value="Ÿ"
```

## parses: errors

```
warning[0,6]:control-character-reference warning[0,6]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
&#x9F;
```

## prints {"mode":"minify"}: code

```
Ÿ
```

## parses {"entry":"decodeEntities"}: answer

```
{"text":"Ÿ","map":[0,6]}
```

## parses {"entry":"decodeEntities","options":{"isAttribute":true}}: answer

```
{"text":"Ÿ","map":[0,6]}
```
