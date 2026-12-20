## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,62|48,49|62,63]" attr[64,81|83,99|82,83|99,100]" open[0,101|1,4] text[101,102] open[102,110|103,109] open[110,121|111,119|119,120]/ close[121,130|123,129] text[130,131] close[131,137|133,136] text[137,138] end=138
```

## parses: tree

```
Document[0,138]
  childNodes: Element[0,137] name="svg" name[1,4] content[101,131] startTag[0,101] endTag[131,137]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,63] name="viewBox" value="1 0 100.5 0.5" name[40,47] value[49,62]
    attributes[2]: Attribute[64,100] name="enable-background" value="new 0 0 100.5 .5" name[64,81] value[83,99]
    childNodes[0]: Text[101,102] value="\n"
    childNodes[1]: Element[102,130] name="filter" name[103,109] content[110,121] startTag[102,110] endTag[121,130]
      childNodes: Element[110,121] name="feOffset" selfClosing name[111,119] content[121,121] startTag[110,121]
    childNodes[2]: Text[130,131] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" viewBox="1 0 100.5 0.5"
  enable-background="new 0 0 100.5 .5"
>
<filter><feOffset/></filter>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="1 0 100.5 0.5" enable-background="new 0 0 100.5 .5"><filter><feOffset/></filter></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="1 0 100.5 0.5" enable-background="new 0 0 100.5 .5">
<filter><feOffset/></filter>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="1 0 100.5 0.5" enable-background="new 0 0 100.5 .5">
<filter><feOffset/></filter>
</svg>

```
