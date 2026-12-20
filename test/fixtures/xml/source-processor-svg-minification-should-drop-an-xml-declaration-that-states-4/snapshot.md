## tokenizes: tokens

```
comment[0,38|2,36|0,2]<? attr[43,48|50,76|49,50|76,77]" open[38,79|39,42|77,78]/ text[79,80] end=80
```

## parses: tree

```
Document[0,80]
  childNodes[0]: ProcessingInstruction[0,38] name="xml" value="version=\"1.0\" standalone=\"yes\""
  childNodes[1]: Element[38,79] name="svg" selfClosing name[39,42] content[79,79] startTag[38,79]
    attributes: Attribute[43,77] name="xmlns" value="http://www.w3.org/2000/svg" name[43,48] value[50,76]
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" standalone="yes"?><svg xmlns="http://www.w3.org/2000/svg"/>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" standalone="yes"?><svg xmlns="http://www.w3.org/2000/svg"/>

```
