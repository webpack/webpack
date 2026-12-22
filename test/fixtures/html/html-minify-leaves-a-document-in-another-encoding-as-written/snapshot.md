## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] attr[21,28|30,41|29,30|41,42]" open[15,43|16,20] comment[43,55|47,52|43,47]<!-- open[55,58|56,57] text[58,59] close[59,63|61,62] text[63,64] comment[64,76|68,73|64,68]<!-- end=76
```

## parses: tree

```
Document[0,76]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[15,43] name="meta" selfClosing name[16,20] content[43,43] startTag[15,43]
        attributes: Attribute[21,42] name="charset" value="iso-2022-jp" name[21,28] value[30,41]
      childNodes[1]: Comment[43,55] value=" \u001b$B "
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[55,63] name="b" name[56,57] content[58,59] startTag[55,58] endTag[59,63]
        childNodes: Text[58,59] value="x"
      childNodes[1]: Text[63,64] value=" "
      childNodes[2]: Comment[64,76] value=" \u001b(B "
```

## prints {"mode":"beautify"}: code

```
<!doctype html><meta charset="iso-2022-jp" /><!-- \u001b$B --><b>x</b> <!-- \u001b(B -->
```

## prints {"mode":"minify"}: code

```
<!doctype html><meta charset=iso-2022-jp><b>x</b> 
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><meta charset="iso-2022-jp"><!-- \u001b$B --><b>x</b> <!-- \u001b(B -->
```

## prints {"print":"htmlMinify","minimizer":{"asset":"a.html"}}: code

```
<!DOCTYPE html><meta charset="iso-2022-jp"><!-- \u001b$B --><b>x</b> <!-- \u001b(B -->
── warnings
Left as written: the document declares an encoding other than UTF-8 that its bytes cannot be read in and written back from
```
