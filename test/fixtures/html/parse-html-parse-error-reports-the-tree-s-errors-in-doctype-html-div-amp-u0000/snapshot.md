## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,20|16,19] warning[25,26]:unexpected-null-character text[20,26] end=26
```

## parses: tree

```
Document[0,26]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,26] name="div" name[16,19] content[20,26] startTag[15,20]
        childNodes: Text[20,26] value="&"
```

## parses: errors

```
warning[25,26]:unexpected-null-character warning[20,26]:invalid-codepoint warning[26,26]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><div>&amp;</div>
```

## prints {"mode":"minify"}: code

```
<!doctype html><div>&</div>
```

## prints {"mode":"copy"}: code

```
"<!DOCTYPE html><div>&amp;\u0000"
```
