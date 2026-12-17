## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] comment[15,23|19,20|15,19]<!-- open[23,26|24,25] text[26,27] close[27,31|29,30] end=31
```

## parses: tree

```
Document[0,31]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Comment[15,23] value="c"
  childNodes[2]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[23,31] name="p" name[24,25] content[26,27] startTag[23,26] endTag[27,31]
        childNodes: Text[26,27] value="x"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><!--c--><p>x</p>
```

## prints {"mode":"minify"}: code

```
<!doctype html><p>x
```

## prints {"visit":{"types":["Comment","Doctype"],"fields":["value"],"exit":false}}: visits

```
Doctype[0,15] value=""
Comment[15,23] value="c"
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><!--c--><p>x</p>
```
