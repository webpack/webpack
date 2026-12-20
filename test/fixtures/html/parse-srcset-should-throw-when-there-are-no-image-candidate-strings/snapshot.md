## tokenizes: tokens

```
text[0,3] end=3
```

## parses: tree

```
Document[0,3]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[3,3]:expected-doctype-but-got-eof
```

## parses {"entry":"parseSrcset"}: answer

```
throws: Must contain one or more image candidate strings
```

## parses {"entry":"parseSrc"}: answer

```
throws: Must be non-empty
```

## prints {"mode":"copy"}: code

```
   
```
