## tokenizes: tokens

```
warning[4,5]:missing-semicolon-after-character-reference text[0,8] end=8
```

## parses: tree

```
Document[0,8]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,8] value="¬pre;"
```

## parses: errors

```
warning[4,5]:missing-semicolon-after-character-reference warning[0,8]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
&notpre;
```

## prints {"mode":"minify"}: code

```
¬pre;
```

## parses {"entry":"decodeEntities"}: answer

```
{"text":"¬pre;","map":[0,0,0,0,0,8]}
```

## parses {"entry":"decodeEntities","options":{"isAttribute":true}}: answer

```
{"text":"&notpre;"}
```
