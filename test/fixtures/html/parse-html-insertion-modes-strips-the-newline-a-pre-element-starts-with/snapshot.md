## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] close[27,34|29,33] open[34,40|35,39] open[40,45|41,44] text[45,46] close[46,52|48,51] close[52,59|54,58] close[59,66|61,65] end=66
```

## parses: tree

```
Document[0,66]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,66] name="html" name[16,20] content[21,59] startTag[15,21] endTag[59,66]
    childNodes[0]: Element[21,27] name="head" name[22,26] content[27,27] startTag[21,27]
    childNodes[1]: Element[34,66] name="body" name[35,39] content[40,66] startTag[34,40]
      childNodes: Element[40,52] name="pre" name[41,44] content[45,46] startTag[40,45] endTag[46,52]
```

## prints {"mode":"beautify"}: code

```
<!doctype html><html><head></head><body><pre>
</pre></body></html>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head></head><body><pre></pre></body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><html><head></head><body><pre>
</pre></body></html>
```
