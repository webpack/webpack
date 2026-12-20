## tokenizes: tokens

```
doctype[0,63|10,14|23,61|-1,-1] open[63,66|64,65] text[66,67] open[67,74|68,73] close[74,82|76,81] end=82
```

## parses: tree

```
Document[0,82]
  childNodes[0]: Doctype[0,63] name="html" publicId[23,61]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[63,82] name="p" name[64,65] content[66,82] startTag[63,66]
        childNodes[0]: Text[66,67] value="x"
        childNodes[1]: Element[67,82] name="table" name[68,73] content[74,74] startTag[67,74] endTag[74,82]
```

## parses: errors

```
warning[0,63]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"><p
  >x<table></table></p
>
```

## prints {"mode":"minify"}: code

```
<!doctype html PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"><p>x<table></table>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"><p>x<table></table>
```
