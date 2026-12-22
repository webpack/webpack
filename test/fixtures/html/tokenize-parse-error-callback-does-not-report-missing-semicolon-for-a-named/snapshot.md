## tokenizes: tokens

```
text[0,7] end=7
```

## parses: tree

```
Document[0,7]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,7] value="a&b"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
a&amp;b
```

## prints {"mode":"minify"}: code

```
a&b
```

## parses {"entry":"decodeEntities"}: answer

```
{"text":"a&b","map":[0,1,6,7]}
```

## parses {"entry":"decodeEntities","options":{"isAttribute":true}}: answer

```
{"text":"a&b","map":[0,1,6,7]}
```
