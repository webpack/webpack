## tokenizes: tokens

```
doctype[0,66|10,14|23,61|64,64] open[66,69|67,68] text[69,70] open[70,77|71,76] close[77,85|79,84] end=85
```

## parses: tree

```
Document[0,85]
  childNodes[0]: Doctype[0,66] name="html" publicId[23,61] systemId[64,64]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[66,70] name="p" name[67,68] content[69,70] startTag[66,69]
        childNodes: Text[69,70] value="a"
      childNodes[1]: Element[70,85] name="table" name[71,76] content[77,77] startTag[70,77] endTag[77,85]
```

## parses: errors

```
warning[0,66]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" ""><p
  >a</p
><table></table>
```

## prints {"mode":"minify"}: code

```
<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" ""><p>a<table></table>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" ""><p>a<table></table>
```
