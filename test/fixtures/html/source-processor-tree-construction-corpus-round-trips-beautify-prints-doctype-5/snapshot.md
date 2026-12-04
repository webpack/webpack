## tokenizes: tokens

```
doctype[0,83|10,14|-1,-1|23,81] open[83,86|84,85] open[86,93|87,92] end=93
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,83] name="html" systemId[23,81]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[83,93] name="p" name[84,85] content[86,93] startTag[83,86]
        childNodes: Element[86,93] name="table" name[87,92] content[93,93] startTag[86,93]
```

## parses: errors

```
warning[0,83]:unknown-doctype warning[93,93]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<!doctype html SYSTEM "http://www.ibm.com/data/dtd/v11/ibmxhtml1-transitional.dtd"><p><table></table>
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html SYSTEM "http://www.ibm.com/data/dtd/v11/ibmxhtml1-transitional.dtd"><p><table></table></p>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,83] name="html" systemId[23,81]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[83,93] name="p" name[84,85] content[86,93] startTag[83,86]
        childNodes: Element[86,93] name="table" name[87,92] content[93,93] startTag[86,93]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,83]:unknown-doctype warning[93,93]:expected-closing-tag-but-got-eof
```
