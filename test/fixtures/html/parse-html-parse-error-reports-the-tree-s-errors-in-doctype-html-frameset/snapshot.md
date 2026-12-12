## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,25|16,24] doctype[25,40|35,39|-1,-1|-1,-1] text[40,42] open[42,45|43,44] close[45,49|47,48] close[49,60|51,59] close[60,71|62,70] end=71
```

## parses: tree

```
Document[0,71]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[15,49] name="frameset" name[16,24] content[25,49] startTag[15,25]
      childNodes: Text[40,42] value=" "
```

## parses: errors

```
warning[25,40]:unexpected-doctype warning[40,41]:unexpected-char-in-frameset warning[42,45]:unexpected-start-tag-in-frameset warning[45,49]:unexpected-end-tag-in-frameset warning[60,71]:unexpected-end-tag-after-frameset
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><frameset> </frameset>
```

## prints {"mode":"minify"}: code

```
<!doctype html><frameset> </frameset>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><frameset><!DOCTYPE html>x <b></b></frameset></frameset>
```
