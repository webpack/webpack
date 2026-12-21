## tokenizes: tokens

```
warning[15,16]:unknown-named-character-reference text[0,16] end=16
```

## parses: tree

```
Document[0,16]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,16] value="&hasOwnProperty;"
```

## parses: errors

```
warning[15,16]:unknown-named-character-reference warning[0,16]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
&hasOwnProperty;
```

## parses {"entry":"decodeEntities"}: answer

```
{"text":"&hasOwnProperty;"}
```

## parses {"entry":"decodeEntities","options":{"isAttribute":true}}: answer

```
{"text":"&hasOwnProperty;"}
```
