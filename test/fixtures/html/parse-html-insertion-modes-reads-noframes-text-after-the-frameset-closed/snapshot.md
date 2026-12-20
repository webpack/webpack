## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,25|16,24] close[25,36|27,35] open[36,46|37,45] text[46,49] end=49
```

## parses: tree

```
Document[0,49]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[15,25] name="frameset" name[16,24] content[25,25] startTag[15,25]
    childNodes[2]: Element[36,49] name="noframes" name[37,45] content[46,49] startTag[36,46]
      childNodes: Text[46,49] value="abc"
```

## parses: errors

```
warning[49,49]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!doctype html><frameset></frameset><noframes>abc</noframes>
```

## prints {"mode":"copy"}: code

```
<!doctype html><frameset></frameset><noframes>abc
```
