## tokenizes: tokens

```
doctype[0,66|10,14|23,61|64,64] open[66,69|67,68] text[69,70] close[70,74|72,73] open[74,81|75,80] close[81,89|83,88] end=89
```

## parses: tree

```
Document[0,89]
  childNodes[0]: Doctype[0,66] name="html" publicId[23,61] systemId[64,64]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[66,74] name="p" name[67,68] content[69,70] startTag[66,69] endTag[70,74]
        childNodes: Text[69,70] value="a"
      childNodes[1]: Element[74,89] name="table" name[75,80] content[81,81] startTag[74,81] endTag[81,89]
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
<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" ""><p>a</p><table></table>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" ""><p>a</p><table></table>
```
