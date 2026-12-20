## tokenizes: tokens

```
doctype[0,29|10,14|23,27|-1,-1] open[29,32|30,31] text[32,33] open[33,40|34,39] close[40,48|42,47] end=48
```

## parses: tree

```
Document[0,48]
  childNodes[0]: Doctype[0,29] name="html" publicId[23,27]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[29,48] name="p" name[30,31] content[32,48] startTag[29,32]
        childNodes[0]: Text[32,33] value="x"
        childNodes[1]: Element[33,48] name="table" name[34,39] content[40,40] startTag[33,40] endTag[40,48]
```

## parses: errors

```
warning[0,29]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html PUBLIC "HTML"><p>x<table></table></p>
```

## prints {"mode":"minify"}: code

```
<!doctype html PUBLIC "HTML"><p>x<table></table>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html PUBLIC "HTML"><p>x<table></table>
```
