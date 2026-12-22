## tokenizes: tokens

```
warning[11,12]:unknown-named-character-reference text[0,12] end=12
```

## parses: tree

```
Document[0,12]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,12] value="&zzzunknown;"
```

## parses: errors

```
warning[11,12]:unknown-named-character-reference warning[0,12]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
&zzzunknown;
```

## parses {"entry":"decodeEntities"}: answer

```
{"text":"&zzzunknown;"}
```

## parses {"entry":"decodeEntities","options":{"isAttribute":true}}: answer

```
{"text":"&zzzunknown;"}
```
