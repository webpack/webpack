## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,25|16,24] close[25,29|27,28] end=29
```

## parses: tree

```
Document[0,29]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[15,29] name="template" name[16,24] content[25,29] startTag[15,25]
        content: DocumentFragment[0,0]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[25,29]:unexpected-end-tag warning[29,29]:eof-in-template
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><template></template>
```

## prints {"mode":"minify"}: code

```
<!doctype html><template></template>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><template></x>
```
