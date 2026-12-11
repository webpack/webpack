## tokenizes: tokens

```
comment[0,43|2,41|0,2]<? attr[48,53|55,81|54,55|81,82]" open[43,84|44,47|82,83]/ text[84,85] end=85
```

## parses: tree

```
Document[0,85]
  childNodes[0]: ProcessingInstruction[0,43] name="xml" value="version=\"1.0\" encoding=\"ISO-8859-1\""
  childNodes[1]: Element[43,84] name="svg" selfClosing name[44,47] content[84,84] startTag[43,84]
    attributes: Attribute[48,82] name="xmlns" value="http://www.w3.org/2000/svg" name[48,53] value[55,81]
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="ISO-8859-1"?><svg xmlns="http://www.w3.org/2000/svg"/>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="ISO-8859-1"?><svg xmlns="http://www.w3.org/2000/svg"/>

```
