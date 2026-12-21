## tokenizes: tokens

```
text[0,24] end=24
```

## parses: tree

```
Document[0,24]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,24] value="foo & bar A baz"
```

## parses: errors

```
warning[0,24]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
foo &amp; bar &#x41; baz
```

## prints {"mode":"minify"}: code

```
foo & bar A baz
```

## parses {"entry":"decodeEntities"}: answer

```
{"text":"foo & bar A baz","map":[0,1,2,3,4,9,10,11,12,13,14,20,21,22,23,24]}
```

## parses {"entry":"decodeEntities","options":{"isAttribute":true}}: answer

```
{"text":"foo & bar A baz","map":[0,1,2,3,4,9,10,11,12,13,14,20,21,22,23,24]}
```
