## tokenizes: tokens

```
attr[5,12|14,25|13,14|25,26]" attr[27,35|37,44|36,37|44,45]" attr[46,51|53,79|52,53|79,80]" open[0,81|1,4] attr[87,88|90,99|89,90|99,100]" open[81,102|82,86|100,101]/ close[102,108|104,107] text[108,109] end=109
```

## parses: tree

```
Document[0,109]
  childNodes: Element[0,108] name="svg" name[1,4] content[81,102] startTag[0,81] endTag[102,108]
    attributes[0]: Attribute[5,26] name="viewBox" value="0 0 100 100" name[5,12] value[14,25]
    attributes[1]: Attribute[27,45] name="overflow" value="visible" name[27,35] value[37,44]
    attributes[2]: Attribute[46,80] name="xmlns" value="http://www.w3.org/2000/svg" name[46,51] value[53,79]
    childNodes: Element[81,102] name="path" selfClosing name[82,86] content[102,102] startTag[81,102]
      attributes: Attribute[87,100] name="d" value="M-90 10h1" name[87,88] value[90,99]
```

## prints {"mode":"beautify"}: code

```
<svg
  viewBox="0 0 100 100" overflow="visible" xmlns="http://www.w3.org/2000/svg"
><path d="M-90 10h1"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg viewBox="0 0 100 100" overflow="visible" xmlns="http://www.w3.org/2000/svg"><path d="M-90 10h1"/></svg>
```

## prints {"mode":"minify","removeOffCanvasSvgPaths":true}: code

```
<svg viewBox="0 0 100 100" overflow="visible" xmlns="http://www.w3.org/2000/svg"><path d="M-90 10h1"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg viewBox="0 0 100 100" overflow="visible" xmlns="http://www.w3.org/2000/svg"><path d="M-90 10h1"/></svg>

```
