## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,25|16,24] open[25,34|26,33] close[34,44|36,43] close[44,54|46,53] open[54,63|55,62] close[63,70|65,69] open[70,75|71,74] end=75
```

## parses: tree

```
Document[0,75]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[15,75] name="template" name[16,24] content[25,75] startTag[15,25]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[25,44] name="caption" name[26,33] content[34,34] startTag[25,34] endTag[34,44]
          childNodes[1]: Element[54,70] name="caption" name[55,62] content[63,70] startTag[54,63]
          childNodes[2]: Element[70,75] name="colgroup" name[71,74] content[75,75]
            childNodes: Element[70,75] name="col" selfClosing name[71,74] content[75,75] startTag[70,75]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[44,54]:unexpected-end-tag warning[63,70]:unexpected-end-tag warning[75,75]:eof-in-template
```

## prints {"mode":"beautify"}: code

```
<!doctype html><template
  ><caption></caption
  ><caption></caption
  ><colgroup><col /></colgroup></template
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><template><caption><caption><colgroup><col></template>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><template><caption></caption></caption><caption></body><col>
```
