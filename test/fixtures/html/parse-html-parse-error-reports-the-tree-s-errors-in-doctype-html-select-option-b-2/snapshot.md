## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,23|16,22] open[23,31|24,30] open[31,34|32,33] open[34,42|35,41] end=42
```

## parses: tree

```
Document[0,42]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,42] name="select" name[16,22] content[23,42] startTag[15,23]
        childNodes: Element[23,42] name="option" name[24,30] content[31,42] startTag[23,31]
          childNodes: Element[31,42] name="b" name[32,33] content[34,42] startTag[31,34]
            childNodes: Element[34,42] name="option" name[35,41] content[42,42] startTag[34,42]
```

## parses: errors

```
warning[34,42]:unexpected-start-tag-implies-end-tag warning[42,42]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><select><option><b><option></option></b></option></select>
```

## prints {"mode":"minify"}: code

```
<!doctype html><select><option><b><option></b></select>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><select><option><b><option>
```
