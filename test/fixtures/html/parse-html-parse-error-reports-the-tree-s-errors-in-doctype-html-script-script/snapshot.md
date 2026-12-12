## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,23|16,22] error[35,35]:eof-in-script-html-comment-like-text text[23,27] close[27,35|29,35] end=35
```

## parses: tree

```
Document[0,35]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[15,35] name="script" name[16,22] content[23,35] startTag[15,23]
        childNodes: Text[23,35] value="<!--</script"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
error[35,35]:eof-in-script-html-comment-like-text warning[35,35]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><script><!--</script</script>
```

## prints {"mode":"minify"}: code

```
<!doctype html><script><!--</script</script>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><script><!--</script
```
