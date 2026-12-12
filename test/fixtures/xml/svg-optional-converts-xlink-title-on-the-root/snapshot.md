## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" attr[83,88|90,92|89,90|92,93]" attr[94,100|102,104|101,102|104,105]" attr[106,117|119,123|118,119|123,124]" open[0,126|1,4|124,125]/ text[126,127] end=127
```

## parses: tree

```
Document[0,127]
  childNodes: Element[0,126] name="svg" selfClosing name[1,4] content[126,126] startTag[0,126]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    attributes[2]: Attribute[83,93] name="width" value="10" name[83,88] value[90,92]
    attributes[3]: Attribute[94,105] name="height" value="10" name[94,100] value[102,104]
    attributes[4]: Attribute[106,124] name="xlink:title" value="root" name[106,117] value[119,123]
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
  width="10" height="10" xlink:title="root"
/>
```

## prints {"mode":"minify","removeSvgXlink":true,"removeSvgDimensions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 10 10"><title>root</title></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="10" height="10" xlink:title="root"/>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="10" height="10" xlink:title="root"/>

```
