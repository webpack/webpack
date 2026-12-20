## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,23|16,22] open[23,30|24,29] end=30
```

## parses: tree

```
Document[0,30]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[15,23] name="select" name[16,22] content[23,23] startTag[15,23]
      childNodes[1]: Element[23,30] name="input" selfClosing name[24,29] content[30,30] startTag[23,30]
```

## parses: errors

```
warning[23,30]:unexpected-input-in-select
```

## prints {"mode":"beautify"}: code

```
<!doctype html><select></select><input />
```

## prints {"mode":"minify"}: code

```
<!doctype html><select></select><input>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><select><input>
```
