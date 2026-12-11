## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,25|16,24] end=25
```

## parses: tree

```
Document[0,25]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[15,25] name="frameset" name[16,24] content[25,25] startTag[15,25]
```

## parses: errors

```
warning[25,25]:eof-in-frameset
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><frameset></frameset>
```

## prints {"mode":"minify"}: code

```
<!doctype html><frameset></frameset>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><frameset>
```
