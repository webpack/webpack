## tokenizes: tokens

```
doctype[0,30|10,14|23,24|27,28] attr[35,37|38,39] attr[40,41|-1,-1] open[30,42|31,34] text[42,43] close[43,49|45,48] open[49,52|50,51] text[52,53] open[53,56|54,55] text[56,57] close[57,61|59,60] text[61,62] close[62,66|64,65] end=66
```

## parses: tree

```
Document[0,66]
  childNodes[0]: Doctype[0,30] name="html" publicId[23,24] systemId[27,28]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[30,49] name="div" name[31,34] content[42,43] startTag[30,42] endTag[43,49]
        attributes[0]: Attribute[35,39] name="id" value="a" name[35,37] value[38,39]
        attributes[1]: Attribute[40,41] name="c" name[40,41]
        childNodes: Text[42,43] value="x"
      childNodes[1]: Element[49,52] name="b" name[50,51] content[52,52] startTag[49,52]
        childNodes: Text[52,53] value="1"
      childNodes[2]: Element[53,66] name="p" name[54,55] content[56,62] startTag[53,56] endTag[62,66]
        childNodes[0]: Element[0,61] name="b"
          childNodes: Text[56,57] value="2"
        childNodes[1]: Text[61,62] value="3"
```

## parses: errors

```
warning[0,30]:unknown-doctype warning[57,61]:adoption-agency-1.3
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html PUBLIC "a" "b"><div id="a" c>x</div><b>1</b><p><b>2</b>3</p>
```

## prints {"mode":"minify"}: code

```
<!doctype html PUBLIC "a" "b"><div id=a c>x</div><b>1</b><p><b>2</b>3
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html PUBLIC "a" "b"><div id=a c>x</div><b>1<p>2</b>3</p>
```
