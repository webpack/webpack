## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,25|16,24] open[25,29|26,28] text[29,30] close[30,35|32,34] close[35,46|37,45] end=46
```

## parses: tree

```
Document[0,46]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[15,46] name="template" name[16,24] content[25,35] startTag[15,25] endTag[35,46]
        content: DocumentFragment[0,0]
          childNodes: Element[25,35] name="li" name[26,28] content[29,30] startTag[25,29] endTag[30,35]
            childNodes: Text[29,30] value="a"
    childNodes[1]: Element[0,0] name="body"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><template><li>a</li></template>
```

## prints {"mode":"minify"}: code

```
<!doctype html><template><li>a</template>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><template><li>a</li></template>
```
