## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,25|16,24] close[25,36|27,35] attr[39,44|46,62|45,46|62,63]" open[36,64|37,38] end=64
```

## parses: tree

```
Document[0,64]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[15,36] name="textarea" name[16,24] content[25,25] startTag[15,25] endTag[25,36]
      childNodes[1]: Element[36,64] name="p" name[37,38] content[64,64] startTag[36,64]
        attributes: Attribute[39,63] name="title" value="</textarea><img>" name[39,44] value[46,62]
```

## prints {"mode":"beautify"}: code

```
<!doctype html><textarea></textarea><p title="</textarea><img>"></p>
```

## prints {"mode":"minify"}: code

```
<!doctype html><textarea></textarea><p title="</textarea><img>">
```

## prints {"mode":"copy"}: code

```
<!doctype html><textarea></textarea><p title="</textarea><img>">
```
