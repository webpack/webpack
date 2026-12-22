## tokenizes: tokens

```
text[0,8] end=8
```

## parses: tree

```
Document[0,8]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,8] value="x yz"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
x&#32;yz
```

## prints {"mode":"minify"}: code

```
x yz
```

## parses {"entry":"decodeEntities"}: answer

```
{"text":"x yz","map":[0,1,6,7,8]}
```

## parses {"entry":"decodeEntities","options":{"isAttribute":true}}: answer

```
{"text":"x yz","map":[0,1,6,7,8]}
```
