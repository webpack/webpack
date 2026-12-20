## tokenizes: tokens

```
attr[5,12|14,21|13,14|21,22]" attr[23,33|35,37|34,35|37,38]" open[0,40|1,4|38,39]/ end=40
```

## parses: tree

```
Document[0,40]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,40] name="svg" svg selfClosing name[1,4] content[40,40] startTag[0,40]
        attributes[0]: Attribute[5,22] name="viewBox" value="0 0 1 1" name[5,12] value[14,21]
        attributes[1]: Attribute[23,38] name="xlink:href" value="#a" name[23,33] value[35,37]
```

## parses: errors

```
warning[0,40]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg viewbox="0 0 1 1" xlink:href="#a" />
```

## prints {"mode":"minify"}: code

```
<svg viewbox="0 0 1 1" xlink:href=#a />
```

## prints {"mode":"copy"}: code

```
<svg viewbox="0 0 1 1" xlink:href="#a"/>
```
