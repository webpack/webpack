## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] warning[22,23]:unexpected-null-character text[22,25] open[25,29|26,28] end=29
```

## parses: tree

```
Document[0,29]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[22,25] value=" x"
      childNodes[1]: Element[15,29] name="table" name[16,21] content[22,29] startTag[15,22]
        childNodes: Element[25,29] name="tbody" name[26,28] content[29,29]
          childNodes: Element[25,29] name="tr" name[26,28] content[29,29] startTag[25,29]
```

## parses: errors

```
warning[22,23]:unexpected-null-character warning[22,23]:invalid-codepoint warning[22,25]:unexpected-character-implies-table-voodoo warning[22,25]:unexpected-character-implies-table-voodoo warning[29,29]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><body> x<table><tr></tr></table></body>
```

## prints {"mode":"minify"}: code

```
<!doctype html><body> x<table><tr></table></body>
```

## prints {"mode":"copy"}: code

```
"<!DOCTYPE html><table>\u0000 x<tr>"
```
