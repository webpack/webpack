## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,25|16,24] open[25,33|26,31|31,32]/ close[33,44|35,43] end=44
```

## parses: tree

```
Document[0,44]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[15,33] name="frameset" name[16,24] content[25,33] startTag[15,25]
      childNodes: Element[25,33] name="frame" selfClosing name[26,31] content[33,33] startTag[25,33]
```

## prints {"mode":"beautify"}: code

```
<!doctype html><frameset><frame /></frameset>
```

## prints {"mode":"minify"}: code

```
<!doctype html><frameset><frame></frameset>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><frameset><frame/></frameset>
```
