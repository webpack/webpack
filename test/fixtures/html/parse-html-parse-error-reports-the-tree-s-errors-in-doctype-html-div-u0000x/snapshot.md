## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,20|16,19] warning[20,21]:unexpected-null-character text[20,22] end=22
```

## parses: tree

```
Document[0,22]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,22] name="div" name[16,19] content[20,22] startTag[15,20]
        childNodes: Text[20,22] value="x"
```

## parses: errors

```
warning[20,21]:unexpected-null-character warning[20,21]:invalid-codepoint warning[22,22]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><div>x</div>
```

## prints {"mode":"minify"}: code

```
<!doctype html><div>x</div>
```

## prints {"mode":"copy"}: code

```
"<!DOCTYPE html><div>\u0000x"
```
