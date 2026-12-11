## tokenizes: tokens

```
comment[0,21|2,19|0,2]<? attr[26,31|33,59|32,33|59,60]" open[21,62|22,25|60,61]/ text[62,63] end=63
```

## parses: tree

```
Document[0,63]
  childNodes[0]: ProcessingInstruction[0,21] name="xml" value="version=\"1.1\""
  childNodes[1]: Element[21,62] name="svg" selfClosing name[22,25] content[62,62] startTag[21,62]
    attributes: Attribute[26,60] name="xmlns" value="http://www.w3.org/2000/svg" name[26,31] value[33,59]
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.1"?><svg xmlns="http://www.w3.org/2000/svg"/>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.1"?><svg xmlns="http://www.w3.org/2000/svg"/>

```
