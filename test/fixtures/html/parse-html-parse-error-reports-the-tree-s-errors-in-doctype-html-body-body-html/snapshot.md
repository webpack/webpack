## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] close[21,28|23,27] close[28,35|30,34] open[35,38|36,37] close[38,42|40,41] text[42,43] end=43
```

## parses: tree

```
Document[0,43]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[15,43] name="body" name[16,20] content[21,43] startTag[15,21]
      childNodes[0]: Element[35,42] name="p" name[36,37] content[38,38] startTag[35,38] endTag[38,42]
      childNodes[1]: Text[42,43] value="x"
```

## parses: errors

```
warning[35,38]:expected-eof-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><body><p></p>x</body></html>
```

## prints {"mode":"minify"}: code

```
<!doctype html><body><p></p>x</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><body></body></html><p></p>x
```
