## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,23|16,22] open[23,31|24,30] end=31
```

## parses: tree

```
Document[0,31]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[15,23] name="button" name[16,22] content[23,23] startTag[15,23]
      childNodes[1]: Element[23,31] name="button" name[24,30] content[31,31] startTag[23,31]
```

## parses: errors

```
warning[23,31]:unexpected-start-tag-implies-end-tag warning[31,31]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><button></button><button></button>
```

## prints {"mode":"minify"}: code

```
<!doctype html><button></button><button></button>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><button><button>
```
