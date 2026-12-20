## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,67|48,49|67,68]" open[0,70|1,4|68,69]/ text[70,71] end=71
```

## parses: tree

```
Document[0,71]
  childNodes: Element[0,70] name="svg" selfClosing name[1,4] content[70,70] startTag[0,70]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,68] name="viewBox" value=" 0 0      150 100 " name[40,47] value[49,67]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox=" 0 0      150 100 "/>
```

## prints {"mode":"minify","shortenSvgNumbers":true,"sortAttributes":true}: code

```
<svg viewBox="0 0 150 100" xmlns="http://www.w3.org/2000/svg"/>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox=" 0 0      150 100 "/>

```
