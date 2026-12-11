## tokenizes: tokens

```
comment[0,38|2,36|0,2]<? text[38,39] doctype[39,53|49,52|-1,-1|-1,-1|-1,-1] text[53,54] attr[59,64|66,92|65,66|92,93]" open[54,95|55,58|93,94]/ text[95,96] end=96
```

## parses: tree

```
Document[0,96]
  childNodes[0]: ProcessingInstruction[0,38] name="xml" value="version=\"1.0\" standalone=\"yes\""
  childNodes[1]: Doctype[39,53] name="svg"
  childNodes[2]: Element[54,95] name="svg" selfClosing name[55,58] content[95,95] startTag[54,95]
    attributes: Attribute[59,93] name="xmlns" value="http://www.w3.org/2000/svg" name[59,64] value[66,92]
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" standalone="yes"?><!DOCTYPE svg><svg xmlns="http://www.w3.org/2000/svg"/>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeXmlDoctype":true}: code

```
<?xml version="1.0" standalone="yes"?><svg xmlns="http://www.w3.org/2000/svg"/>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" standalone="yes"?>
<!DOCTYPE svg>
<svg xmlns="http://www.w3.org/2000/svg"/>

```
