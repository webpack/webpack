## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] end=22
```

## parses: tree

```
Document[0,22]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,22] name="img" selfClosing name[16,21] content[22,22]
```

## parses: errors

```
warning[15,22]:unexpected-start-tag-treated-as
```

## prints {"mode":"beautify"}: code

```
<!doctype html><img />
```

## prints {"mode":"minify"}: code

```
<!doctype html><img>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><image>
```
