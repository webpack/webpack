## tokenizes: tokens

```
doctype[0,83|10,14|-1,-1|23,81] open[83,86|84,85] text[86,87] open[87,94|88,93] close[94,102|96,101] end=102
```

## parses: tree

```
Document[0,102]
  childNodes[0]: Doctype[0,83] name="html" systemId[23,81]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[83,102] name="p" name[84,85] content[86,102] startTag[83,86]
        childNodes[0]: Text[86,87] value="x"
        childNodes[1]: Element[87,102] name="table" name[88,93] content[94,94] startTag[87,94] endTag[94,102]
```

## parses: errors

```
warning[0,83]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html SYSTEM "http://www.ibm.com/data/dtd/v11/ibmxhtml1-transitional.dtd"><p
  >x<table></table></p
>
```

## prints {"mode":"minify"}: code

```
<!doctype html SYSTEM "http://www.ibm.com/data/dtd/v11/ibmxhtml1-transitional.dtd"><p>x<table></table>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html SYSTEM "http://www.ibm.com/data/dtd/v11/ibmxhtml1-transitional.dtd"><p>x<table></table>
```
