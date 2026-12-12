## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,20|16,19] open[20,23|21,22] close[23,27|25,26] end=27
```

## parses: tree

```
Document[0,27]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,27] name="svg" svg name[16,19] content[20,27] startTag[15,20]
        childNodes: Element[20,27] name="g" svg name[21,22] content[23,27] startTag[20,23]
```

## parses: errors

```
warning[23,27]:unexpected-end-tag warning[23,27]:unexpected-end-tag warning[27,27]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><svg><g></g></svg>
```

## prints {"mode":"minify"}: code

```
<!doctype html><svg><g></g></svg>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><svg><g></x>
```
