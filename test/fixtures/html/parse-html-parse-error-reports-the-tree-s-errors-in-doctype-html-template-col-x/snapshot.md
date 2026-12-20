## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,25|16,24] open[25,30|26,29] close[30,34|32,33] end=34
```

## parses: tree

```
Document[0,34]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[15,34] name="template" name[16,24] content[25,34] startTag[15,25]
        content: DocumentFragment[0,0]
          childNodes: Element[25,30] name="col" selfClosing name[26,29] content[30,30] startTag[25,30]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[30,34]:unexpected-end-tag warning[34,34]:eof-in-template
```

## prints {"mode":"beautify"}: code

```
<!doctype html><template><col /></template>
```

## prints {"mode":"minify"}: code

```
<!doctype html><template><col></template>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><template><col></x>
```
