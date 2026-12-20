## tokenizes: tokens

```
doctype[0,84|10,14|-1,-1|23,82] open[84,87|85,86] text[87,88] open[88,95|89,94] close[95,103|97,102] end=103
```

## parses: tree

```
Document[0,103]
  childNodes[0]: Doctype[0,84] name="html" systemId[23,82]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[84,88] name="p" name[85,86] content[87,88] startTag[84,87]
        childNodes: Text[87,88] value="x"
      childNodes[1]: Element[88,103] name="table" name[89,94] content[95,95] startTag[88,95] endTag[95,103]
```

## parses: errors

```
warning[0,84]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html SYSTEM "https://www.ibm.com/data/dtd/v11/ibmxhtml1-transitional.dtd"><p
  >x</p
><table></table>
```

## prints {"mode":"minify"}: code

```
<!doctype html SYSTEM "https://www.ibm.com/data/dtd/v11/ibmxhtml1-transitional.dtd"><p>x<table></table>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html SYSTEM "https://www.ibm.com/data/dtd/v11/ibmxhtml1-transitional.dtd"><p>x<table></table>
```
