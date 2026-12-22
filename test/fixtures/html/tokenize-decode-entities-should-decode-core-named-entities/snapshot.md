## tokenizes: tokens

```
text[0,31] end=31
```

## parses: tree

```
Document[0,31]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,31] value="&<>\"' "
```

## parses: errors

```
warning[0,31]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
&amp;&lt;&gt;&quot;&apos;&nbsp;
```

## prints {"mode":"minify"}: code

```
&<>"' 
```

## parses {"entry":"decodeEntities"}: answer

```
{"text":"&<>\"' ","map":[0,5,9,13,19,25,31]}
```

## parses {"entry":"decodeEntities","options":{"isAttribute":true}}: answer

```
{"text":"&<>\"' ","map":[0,5,9,13,19,25,31]}
```
