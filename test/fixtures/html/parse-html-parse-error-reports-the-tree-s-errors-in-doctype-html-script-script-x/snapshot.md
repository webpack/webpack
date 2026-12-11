## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,23|16,22] error[33,33]:eof-in-tag attr[32,33|-1,-1] close[23,33|25,31] end=33
```

## parses: tree

```
Document[0,33]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[15,33] name="script" name[16,22] content[23,33] startTag[15,23]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
error[33,33]:eof-in-tag warning[33,33]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><script></script>
```

## prints {"mode":"minify"}: code

```
<!doctype html><script></script>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><script></script x
```
