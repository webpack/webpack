## tokenizes: tokens

```
attr[5,10|12,40|11,12|40,41]" open[0,42|1,4] open[42,52|43,50|50,51]/ open[52,59|53,57|57,58]/ close[59,65|61,64] text[65,66] end=66
```

## parses: tree

```
Document[0,66]
  childNodes: Element[0,65] name="svg" name[1,4] content[42,59] startTag[0,42] endTag[59,65]
    attributes: Attribute[5,41] name="xmlns" value=" http://www.w3.org/2000/svg " name[5,10] value[12,40]
    childNodes[0]: Element[42,52] name="unknown" selfClosing name[43,50] content[52,52] startTag[42,52]
    childNodes[1]: Element[52,59] name="rect" selfClosing name[53,57] content[59,59] startTag[52,59]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns=" http://www.w3.org/2000/svg "><unknown/><rect/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns=" http://www.w3.org/2000/svg "><unknown/><rect/></svg>

```

## prints {"collapseAttributeWhitespace":true,"removeUnknownElements":true,"print":"xmlMinify","minimizer":{"asset":"a.svg"}}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect/></svg>
```
