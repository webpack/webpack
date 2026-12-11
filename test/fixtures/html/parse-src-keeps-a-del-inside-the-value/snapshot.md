## tokenizes: tokens

```
text[0,6] end=6
```

## parses: tree

```
"Document[0,6]\n  childNodes: Element[0,0] name=\"html\"\n    childNodes[0]: Element[0,0] name=\"head\"\n    childNodes[1]: Element[0,0] name=\"body\"\n      childNodes: Text[0,6] value=\"a.png\""
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
"a.png"
```

## parses {"entry":"parseSrc"}: answer

```
"[[\"a.png\",0,6]]"
```
