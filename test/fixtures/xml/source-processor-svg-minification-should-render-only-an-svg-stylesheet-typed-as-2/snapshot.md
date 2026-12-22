## tokenizes: tokens

```
text[0,1] attr[6,11|13,39|12,13|39,40]" attr[41,48|50,55|49,50|55,56]" open[1,58|2,5|56,57]/ text[58,59] end=59
```

## parses: tree

```
Document[0,59]
  childNodes: Element[1,58] name="svg" selfClosing name[2,5] content[58,58] startTag[1,58]
    attributes[0]: Attribute[6,40] name="xmlns" value="http://www.w3.org/2000/svg" name[6,11] value[13,39]
    attributes[1]: Attribute[41,56] name="xmlns:p" value="urn:p" name[41,48] value[50,55]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:p="urn:p"/>
```

## prints {"mode":"copy"}: code

```
a<svg xmlns="http://www.w3.org/2000/svg" xmlns:p="urn:p"/>b
```

## prints {"xml":true,"mode":"minify","removeUnusedSvgNamespaces":true,"renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"/>
```
