## tokenizes: tokens

```
text[0,18] end=18
```

## parses: tree

```
Document[0,18]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,18] value="ABC"
```

## parses: errors

```
warning[0,18]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
&#X41;&#X42;&#X43;
```

## prints {"mode":"minify"}: code

```
ABC
```

## parses {"entry":"decodeEntities"}: answer

```
{"text":"ABC","map":[0,6,12,18]}
```

## parses {"entry":"decodeEntities","options":{"isAttribute":true}}: answer

```
{"text":"ABC","map":[0,6,12,18]}
```
