## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,41|1,4|39,40]/ comment[41,62|43,60|41,43]<? text[62,63] end=63
```

## parses: tree

```
Document[0,63]
  childNodes[0]: Element[0,41] name="svg" selfClosing name[1,4] content[41,41] startTag[0,41]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
  childNodes[1]: ProcessingInstruction[41,62] name="xml" value="version=\"1.0\""
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"/><?xml version="1.0"?>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"/><?xml version="1.0"?>

```
