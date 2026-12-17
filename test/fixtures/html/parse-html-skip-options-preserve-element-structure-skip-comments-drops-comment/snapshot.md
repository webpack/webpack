## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] comment[15,25|19,22|15,19]<!-- open[25,28|26,27] close[28,32|30,31] end=32
```

## parses: tree

```
Document[0,32]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Comment[15,25] value=" c "
  childNodes[2]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[25,32] name="p" name[26,27] content[28,28] startTag[25,28] endTag[28,32]
```

## prints {"mode":"beautify"}: code

```
<!doctype html><!-- c --><p></p>
```

## prints {"mode":"minify"}: code

```
<!doctype html><p>
```

## parses {"options":{"skip":{"comments":true}}}: tree

```
Document[0,32]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[25,32] name="p" name[26,27] content[28,28] startTag[25,28] endTag[28,32]
```

## parses {"options":{"skip":{"doctype":true}}}: tree

```
Document[0,32]
  childNodes[0]: Comment[15,25] value=" c "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[25,32] name="p" name[26,27] content[28,28] startTag[25,28] endTag[28,32]
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><!-- c --><p></p>
```
