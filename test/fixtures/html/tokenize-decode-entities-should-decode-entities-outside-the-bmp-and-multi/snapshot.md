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
      childNodes: Text[0,7] value="Æ"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
&AElig;
```

## prints {"mode":"minify"}: code

```
Æ
```

## parses {"entry":"decodeEntities"}: answer

```
{"text":"Æ","map":[0,7]}
```

## parses {"entry":"decodeEntities","options":{"isAttribute":true}}: answer

```
{"text":"Æ","map":[0,7]}
```
