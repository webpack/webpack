## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[50,52|54,54|53,54|54,55]" open[40,57|41,49|55,56]/ open[57,67|58,66] attr[70,76|78,78|77,78|78,79]" open[67,81|68,69|79,80]/ close[81,92|83,91] close[92,98|94,97] end=98
```

## parses: tree

```
Document[0,98]
  childNodes: Element[0,98] name="svg" name[1,4] content[40,92] startTag[0,40] endTag[92,98]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,57] name="metadata" selfClosing name[41,49] content[57,57] startTag[40,57]
      attributes: Attribute[50,55] name="id" name[50,52] value[54,54]
    childNodes[1]: Element[57,92] name="metadata" name[58,66] content[67,81] startTag[57,67] endTag[81,92]
      childNodes: Element[67,81] name="g" selfClosing name[68,69] content[81,81] startTag[67,81]
        attributes: Attribute[70,79] name="xml:id" name[70,76] value[78,78]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><metadata id=""/><metadata><g xml:id=""/></metadata></svg>
```

## prints {"mode":"minify","removeSvgMetadata":true,"removeEmptyAttributes":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"/>
```
