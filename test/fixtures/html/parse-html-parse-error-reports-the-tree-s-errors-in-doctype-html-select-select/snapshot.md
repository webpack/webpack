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
      childNodes: Element[15,23] name="select" name[16,22] content[23,23] startTag[15,23]
```

## parses: errors

```
warning[23,31]:unexpected-select-in-select
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><select></select>
```

## prints {"mode":"minify"}: code

```
<!doctype html><select></select>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><select><select>
```
