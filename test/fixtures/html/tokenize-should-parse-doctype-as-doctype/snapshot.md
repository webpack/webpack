## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,20|16,19] text[20,22] close[22,28|24,27] end=28
```

## parses: tree

```
Document[0,28]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,28] name="div" name[16,19] content[20,22] startTag[15,20] endTag[22,28]
        childNodes: Text[20,22] value="hi"
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><div>hi</div>
```

## prints {"mode":"minify"}: code

```
<!doctype html><div>hi</div>
```
