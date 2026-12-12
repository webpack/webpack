## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] end=27
```

## parses: tree

```
Document[0,27]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[15,27] name="nobr" name[16,20] content[21,27] startTag[15,21]
      childNodes[1]: Element[21,27] name="nobr" name[22,26] content[27,27] startTag[21,27]
```

## parses: errors

```
warning[21,27]:unexpected-start-tag-implies-end-tag warning[27,27]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><nobr></nobr><nobr></nobr>
```

## prints {"mode":"minify"}: code

```
<!doctype html><nobr></nobr><nobr></nobr>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><nobr><nobr>
```
