## tokenizes: tokens

```
text[0,104] end=104
```

## parses: tree

```
Document[0,104]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,104] value="∳∳&∳"
```

## parses: errors

```
warning[0,104]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
&CounterClockwiseContourIntegral;&CounterClockwiseContourIntegral;&amp;&CounterClockwiseContourIntegral;
```

## prints {"mode":"minify"}: code

```
∳∳&∳
```

## parses {"entry":"decodeEntities"}: answer

```
{"text":"∳∳&∳","map":[0,33,66,71,104]}
```

## parses {"entry":"decodeEntities","options":{"isAttribute":true}}: answer

```
{"text":"∳∳&∳","map":[0,33,66,71,104]}
```
