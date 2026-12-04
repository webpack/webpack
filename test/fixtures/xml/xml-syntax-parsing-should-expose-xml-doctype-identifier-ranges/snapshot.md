## tokenizes: tokens

```
doctype[0,40|10,14|23,29|32,38|-1,-1] open[40,47|41,45|45,46]/ end=47
```

## parses: tree

```
Document[0,47]
  childNodes[0]: Doctype[0,40] name="Root" publicId[23,29] systemId[32,38]
  childNodes[1]: Element[40,47] name="Root" selfClosing name[41,45] content[47,47] startTag[40,47]
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE Root PUBLIC "public" "system"><Root/>
```

## parses {"fields":["rangeOf:publicId","rangeOf:systemId"]}: tree

```
Document[0,47]
  childNodes[0]: Doctype[0,40] name="Root" publicId[23,29] systemId[32,38]
  childNodes[1]: Element[40,47] name="Root" selfClosing name[41,45] content[47,47] startTag[40,47]
```

## parses {"fields":["rangeOf:publicId","rangeOf:systemId"]}: fields

```
Document[0,47] rangeOf:publicId=null rangeOf:systemId=null
  Doctype[0,40] rangeOf:publicId=[23,29] rangeOf:systemId=[32,38]
  Element[40,47] rangeOf:publicId=null rangeOf:systemId=null
```
