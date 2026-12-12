## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,25|16,24] close[25,36|27,35] doctype[36,51|46,50|-1,-1|-1,-1] text[51,53] open[53,56|54,55] end=56
```

## parses: tree

```
Document[0,56]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[15,25] name="frameset" name[16,24] content[25,25] startTag[15,25]
    childNodes[2]: Text[51,53] value=" "
```

## parses: errors

```
warning[36,51]:unexpected-doctype warning[51,52]:unexpected-char-after-frameset warning[53,56]:unexpected-start-tag-after-frameset
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><frameset></frameset> 
```

## prints {"mode":"minify"}: code

```
<!doctype html><frameset></frameset>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><frameset></frameset><!DOCTYPE html>x <b>
```
