## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,25|16,24] open[25,34|26,33] text[34,35] close[35,45|37,44] close[45,56|47,55] end=56
```

## parses: tree

```
Document[0,56]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[15,56] name="template" name[16,24] content[25,45] startTag[15,25] endTag[45,56]
        content: DocumentFragment[0,0]
          childNodes: Element[25,45] name="caption" name[26,33] content[34,35] startTag[25,34] endTag[35,45]
            childNodes: Text[34,35] value="x"
    childNodes[1]: Element[0,0] name="body"
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><template><caption>x</caption></template>
```

## prints {"mode":"minify"}: code

```
<!doctype html><template><caption>x</caption></template>
```
