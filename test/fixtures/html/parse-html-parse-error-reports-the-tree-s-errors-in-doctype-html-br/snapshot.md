## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] close[15,20|17,19] end=20
```

## parses: tree

```
Document[0,20]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,20] name="br" selfClosing name[16,19] content[20,15] endTag[15,20]
```

## parses: errors

```
warning[15,20]:unexpected-end-tag-treated-as
```

## prints {"mode":"beautify"}: code

```
<!doctype html><br />
```

## prints {"mode":"minify"}: code

```
<!doctype html><br>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html></br>
```
