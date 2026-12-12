## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? attr[59,64|66,92|65,66|92,93]" open[54,95|55,58|93,94]/ text[95,96] end=96
```

## parses: tree

```
Document[0,96]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[54,95] name="svg" selfClosing name[55,58] content[95,95] startTag[54,95]
    attributes: Attribute[59,93] name="xmlns" value="http://www.w3.org/2000/svg" name[59,64] value[66,92]
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg"/>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"/>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg"/>

```
