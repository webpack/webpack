## tokenizes: tokens

```
text[0,1] end=1
```

## parses: tree

```
"Document[0,0]\n  childNodes: Element[0,0] name=\"html\"\n    childNodes[0]: Element[0,0] name=\"head\"\n    childNodes[1]: Element[0,0] name=\"body\"\n      childNodes: Text[0,1] value=\"\""
```

## parses: errors

```
warning[0,1]:expected-doctype-but-got-chars
```

## parses {"entry":"parseSrc"}: answer

```
"[[\"\",0,1]]"
```

## prints {"mode":"beautify"}: code

```
""
```
