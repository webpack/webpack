## tokenizes: tokens

```
warning[12,13]:unknown-named-character-reference text[0,13] end=13
```

## parses: tree

```
Document[0,13]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,13] value="&constructor;"
```

## parses: errors

```
warning[12,13]:unknown-named-character-reference warning[0,13]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
&constructor;
```

## parses {"entry":"decodeEntities"}: answer

```
{"text":"&constructor;"}
```

## parses {"entry":"decodeEntities","options":{"isAttribute":true}}: answer

```
{"text":"&constructor;"}
```
