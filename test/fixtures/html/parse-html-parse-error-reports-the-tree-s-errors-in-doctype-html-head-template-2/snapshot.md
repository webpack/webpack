## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,31|22,30] open[31,36|32,35] close[36,47|38,46] end=47
```

## parses: tree

```
Document[0,47]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,47] name="head" name[16,20] content[21,47] startTag[15,21]
      childNodes: Element[21,47] name="template" name[22,30] content[31,36] startTag[21,31] endTag[36,47]
        content: DocumentFragment[0,0]
          childNodes: Element[31,36] name="div" name[32,35] content[36,36] startTag[31,36]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[36,47]:end-tag-too-early
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><head><template><div></div></template></head>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><template><div></div></template></head>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><head><template><div></template>
```
