## tokenizes: tokens

```
text[0,15] end=15
```

## parses: tree

```
Document[0,15]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,15] value="ABC"
```

## parses: errors

```
warning[0,15]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
&#65;&#66;&#67;
```

## prints {"mode":"minify"}: code

```
ABC
```

## parses {"entry":"decodeEntities"}: answer

```
{"text":"ABC","map":[0,5,10,15]}
```

## parses {"entry":"decodeEntities","options":{"isAttribute":true}}: answer

```
{"text":"ABC","map":[0,5,10,15]}
```
