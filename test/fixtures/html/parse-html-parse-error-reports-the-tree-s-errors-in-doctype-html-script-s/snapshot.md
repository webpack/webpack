## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,23|16,22] close[23,26|25,26] end=26
```

## parses: tree

```
Document[0,26]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[15,26] name="script" name[16,22] content[23,26] startTag[15,23]
        childNodes: Text[23,26] value="</S"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[26,26]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><script></S</script>
```

## prints {"mode":"minify"}: code

```
<!doctype html><script></S</script>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><script></S
```
