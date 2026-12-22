## tokenizes: tokens

```
warning[3,4]:unknown-named-character-reference text[0,4] end=4
```

## parses: tree

```
Document[0,4]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,4] value="&zz;"
```

## parses: errors

```
warning[3,4]:unknown-named-character-reference warning[0,4]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
&zz;
```

## parses {"entry":"decodeEntities"}: answer

```
{"text":"&zz;"}
```

## parses {"entry":"decodeEntities","options":{"isAttribute":true}}: answer

```
{"text":"&zz;"}
```
