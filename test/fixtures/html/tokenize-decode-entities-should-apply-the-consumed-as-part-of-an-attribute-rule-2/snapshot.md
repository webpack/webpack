## tokenizes: tokens

```
text[0,9] end=9
```

## parses: tree

```
Document[0,9]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,9] value="&=foo"
```

## parses: errors

```
warning[0,9]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
&amp;=foo
```

## prints {"mode":"minify"}: code

```
&=foo
```

## parses {"entry":"decodeEntities"}: answer

```
{"text":"&=foo","map":[0,5,6,7,8,9]}
```

## parses {"entry":"decodeEntities","options":{"isAttribute":true}}: answer

```
{"text":"&=foo","map":[0,5,6,7,8,9]}
```
