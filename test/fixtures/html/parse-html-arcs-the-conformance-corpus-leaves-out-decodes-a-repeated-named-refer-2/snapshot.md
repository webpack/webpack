## tokenizes: tokens

```
warning[9,10]:missing-semicolon-after-character-reference warning[14,15]:missing-semicolon-after-character-reference text[0,14] end=14
```

## parses: tree

```
Document[0,14]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,14] value="&&=&"
```

## parses: errors

```
warning[9,10]:missing-semicolon-after-character-reference warning[14,15]:missing-semicolon-after-character-reference warning[0,14]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
&amp;&amp=&amp;
```

## prints {"mode":"minify"}: code

```
&&=&
```

## prints {"mode":"copy"}: code

```
&amp;&amp=&amp
```

## parses {"entry":"decodeEntities"}: answer

```
{"text":"&&=&","map":[0,5,9,10,14]}
```

## parses {"entry":"decodeEntities","options":{"isAttribute":true}}: answer

```
{"text":"&&amp=&","map":[0,5,6,7,8,9,10,14]}
```
