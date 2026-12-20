## tokenizes: tokens

```
doctype[0,69|10,14|23,67|-1,-1] open[69,72|70,71] text[72,73] open[73,80|74,79] close[80,88|82,87] end=88
```

## parses: tree

```
Document[0,88]
  childNodes[0]: Doctype[0,69] name="html" publicId[23,67]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[69,88] name="p" name[70,71] content[72,88] startTag[69,72]
        childNodes[0]: Text[72,73] value="x"
        childNodes[1]: Element[73,88] name="table" name[74,79] content[80,80] startTag[73,80] endTag[80,88]
```

## parses: errors

```
warning[0,69]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html PUBLIC "+//Silmaril//dtd html Pro v0r11 19970101//EN"><p
  >x<table></table></p
>
```

## prints {"mode":"minify"}: code

```
<!doctype html PUBLIC "+//Silmaril//dtd html Pro v0r11 19970101//EN"><p>x<table></table>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html PUBLIC "+//Silmaril//dtd html Pro v0r11 19970101//EN"><p>x<table></table>
```
