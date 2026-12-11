## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] open[22,32|23,31] doctype[32,47|42,46|-1,-1|-1,-1] close[47,53|49,52] text[53,54] end=54
```

## parses: tree

```
Document[0,54]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[53,54] value="x"
      childNodes[1]: Element[15,54] name="table" name[16,21] content[22,54] startTag[15,22]
        childNodes: Element[22,53] name="colgroup" name[23,31] content[32,53] startTag[22,32]
```

## parses: errors

```
warning[32,47]:unexpected-doctype warning[47,53]:no-end-tag warning[53,54]:unexpected-character-implies-table-voodoo warning[54,54]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html>x<table><colgroup></colgroup></table>
```

## prints {"mode":"minify"}: code

```
<!doctype html>x<table><colgroup></table>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><table><colgroup><!DOCTYPE html></col>x
```
