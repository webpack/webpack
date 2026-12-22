## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] attr[21,28|30,40|29,30|40,41]" open[15,42|16,20] comment[42,52|46,49|42,46]<!-- open[52,55|53,54] text[55,70] close[70,74|72,73] text[74,75] end=75
```

## parses: tree

```
Document[0,75]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[15,42] name="meta" selfClosing name[16,20] content[42,42] startTag[15,42]
        attributes: Attribute[21,41] name="charset" value="iso-8859-1" name[21,28] value[30,40]
      childNodes[1]: Comment[42,52] value=" c "
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[52,74] name="p" name[53,54] content[55,70] startTag[52,55] endTag[70,74]
        childNodes: Text[55,70] value="é é"
      childNodes[1]: Text[74,75] value="\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><meta charset="iso-8859-1" /><!-- c --><p>&#233; &eacute;</p>

```

## prints {"mode":"minify"}: code

```
<!doctype html><meta charset=iso-8859-1><p>é é</p>

```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><meta charset="iso-8859-1"><!-- c --><p>&#233; &eacute;</p>

```

## prints {"print":"htmlMinify","minimizer":{"asset":"a.html"}}: code

```
<!doctype html><meta charset=iso-8859-1><p>é é</p>

```
