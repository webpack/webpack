## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] open[27,33|28,32] close[33,40|35,39] close[40,47|42,46] end=47
```

## parses: tree

```
Document[0,47]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,47] name="html" name[16,20] content[21,40] startTag[15,21] endTag[40,47]
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[21,27] name="meta" selfClosing name[22,26] content[27,27] startTag[21,27]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[27,33]:two-heads-are-not-better-than-one
```

## prints {"mode":"beautify"}: code

```
<!doctype html><html><meta /></head></html>
```

## prints {"mode":"minify"}: code

```
<!doctype html><meta></head></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><HTML><META><HEAD></HEAD></HTML>
```
