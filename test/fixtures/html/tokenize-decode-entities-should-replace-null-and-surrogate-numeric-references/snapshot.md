## tokenizes: tokens

```
warning[0,4]:null-character-reference text[0,4] end=4
```

## parses: tree

```
Document[0,4]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,4] value="�"
```

## parses: errors

```
warning[0,4]:null-character-reference warning[0,4]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
&#0;
```

## prints {"mode":"minify"}: code

```
�
```

## parses {"entry":"decodeEntities"}: answer

```
{"text":"�","map":[0,4]}
```

## parses {"entry":"decodeEntities","options":{"isAttribute":true}}: answer

```
{"text":"�","map":[0,4]}
```
