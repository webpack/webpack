## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,25|16,24] open[25,30|26,29] text[30,32] open[32,35|33,34] close[35,46|37,45] end=46
```

## parses: tree

```
Document[0,46]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[15,46] name="template" name[16,24] content[25,46] startTag[15,25]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[25,30] name="col" selfClosing name[26,29] content[30,30] startTag[25,30]
          childNodes[1]: Text[30,31] value=" "
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[31,32]:unexpected-char-in-column-group warning[32,35]:unexpected-start-tag warning[35,46]:unexpected-end-tag warning[46,46]:eof-in-template
```

## prints {"mode":"beautify"}: code

```
<!doctype html><template><col /> </template>
```

## prints {"mode":"minify"}: code

```
<!doctype html><template><col> </template>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><template><col> x<b></colgroup>
```
