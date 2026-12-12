## tokenizes: tokens

```
doctype[0,17|10,16|-1,-1|-1,-1] open[17,20|18,19] open[20,27|21,26] end=27
```

## parses: tree

```
Document[0,27]
  childNodes[0]: Doctype[0,17] name="potato"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[17,27] name="p" name[18,19] content[20,27] startTag[17,20]
        childNodes: Element[20,27] name="table" name[21,26] content[27,27] startTag[20,27]
```

## parses: errors

```
warning[0,17]:unknown-doctype warning[27,27]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE potato><p><table></table></p>
```

## prints {"mode":"minify"}: code

```
<!doctype potato><p><table></table>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE potato><p><table>
```
