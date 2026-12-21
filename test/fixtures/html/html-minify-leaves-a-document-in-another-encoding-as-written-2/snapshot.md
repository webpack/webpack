## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] attr[21,28|30,41|29,30|41,42]" open[15,43|16,20] comment[43,53|47,50|43,47]<!-- open[53,56|54,55] text[56,57] close[57,61|59,60] end=61
```

## parses: tree

```
Document[0,61]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[15,43] name="meta" selfClosing name[16,20] content[43,43] startTag[15,43]
        attributes: Attribute[21,42] name="charset" value="iso-2022-jp" name[21,28] value[30,41]
      childNodes[1]: Comment[43,53] value=" c "
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[53,61] name="b" name[54,55] content[56,57] startTag[53,56] endTag[57,61]
        childNodes: Text[56,57] value="x"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><meta charset="iso-2022-jp" /><!-- c --><b>x</b>
```

## prints {"mode":"minify"}: code

```
<!doctype html><meta charset=iso-2022-jp><b>x</b>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><meta charset="iso-2022-jp"><!-- c --><b>x</b>
```

## prints {"print":"htmlMinify","minimizer":{"asset":"a.html"}}: code

```
<!doctype html><meta charset=iso-2022-jp><b>x</b>
```
