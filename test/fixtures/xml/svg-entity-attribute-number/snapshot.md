## tokenizes: tokens

```
doctype[0,43|10,13|-1,-1|-1,-1|15,41] attr[48,53|55,81|54,55|81,82]" attr[83,88|90,96|89,90|96,97]" open[43,99|44,47|97,98]/ text[99,100] end=100
```

## parses: tree

```
Document[0,100]
  childNodes[0]: Doctype[0,43] name="svg"
  childNodes[1]: Element[43,99] name="svg" selfClosing name[44,47] content[99,99] startTag[43,99]
    attributes[0]: Attribute[48,82] name="xmlns" value="http://www.w3.org/2000/svg" name[48,53] value[55,81]
    attributes[1]: Attribute[83,97] name="width" value="00001 " name[83,88] value[90,96]
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE svg [<!ENTITY size "00001&#9;">]><svg xmlns="http://www.w3.org/2000/svg" width="&size;"/>
```

## prints {"mode":"minify","shortenSvgNumbers":true}: code

```
<!DOCTYPE svg [<!ENTITY size "00001&#9;">]><svg xmlns="http://www.w3.org/2000/svg" width="1"/>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE svg [<!ENTITY size "00001&#9;">]><svg xmlns="http://www.w3.org/2000/svg" width="&size;"/>

```
