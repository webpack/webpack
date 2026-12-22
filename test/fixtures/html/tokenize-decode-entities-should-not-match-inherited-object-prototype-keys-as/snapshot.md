## tokenizes: tokens

```
warning[9,10]:unknown-named-character-reference text[0,10] end=10
```

## parses: tree

```
Document[0,10]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,10] value="&toString;"
```

## parses: errors

```
warning[9,10]:unknown-named-character-reference warning[0,10]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
&toString;
```

## parses {"entry":"decodeEntities"}: answer

```
{"text":"&toString;"}
```

## parses {"entry":"decodeEntities","options":{"isAttribute":true}}: answer

```
{"text":"&toString;"}
```
