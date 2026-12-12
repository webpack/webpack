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
      childNodes: Text[2,9] value="a.png  "
```

## parses: errors

```
warning[2,9]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
a.png  
```

## parses {"entry":"parseSrc"}: answer

```
[["a.png",2,7]]
```

## prints {"mode":"copy"}: code

```
  a.png  
```
