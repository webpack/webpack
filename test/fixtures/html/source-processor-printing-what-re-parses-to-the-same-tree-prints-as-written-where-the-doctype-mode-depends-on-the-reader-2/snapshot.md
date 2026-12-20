## tokenizes: tokens

```
doctype[0,102|10,14|23,61|64,100] open[102,105|103,104] text[105,106] close[106,110|108,109] open[110,117|111,116] close[117,125|119,124] end=125
```

## parses: tree

```
Document[0,125]
  childNodes[0]: Doctype[0,102] name="html" publicId[23,61] systemId[64,100]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[102,110] name="p" name[103,104] content[105,106] startTag[102,105] endTag[106,110]
        childNodes: Text[105,106] value="a"
      childNodes[1]: Element[110,125] name="table" name[111,116] content[117,117] startTag[110,117] endTag[117,125]
```

## parses: errors

```
warning[0,102]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" "http://www.w3.org/TR/html4/loose.dtd"><p
  >a</p
><table></table>
```

## prints {"mode":"minify"}: code

```
<!doctype html PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" "http://www.w3.org/TR/html4/loose.dtd"><p>a<table></table>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" "http://www.w3.org/TR/html4/loose.dtd"><p>a</p><table></table>
```
