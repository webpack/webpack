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
      childNodes: Text[0,9] value="x<>"
```

## parses: errors

```
warning[0,9]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
x&lt;&gt;
```

## prints {"mode":"minify"}: code

```
x<>
```

## parses {"entry":"decodeEntities"}: answer

```
{"text":"x<>","map":[0,1,5,9]}
```
