## tokenizes: tokens

```
text[0,37] attr[42,47|49,75|48,49|75,76]' open[37,79|38,41] text[79,81] attr[89,94|96,97|95,96|97,98]' open[81,101|82,86|99,100]/ text[101,103] close[103,109|105,108] text[109,164] end=164
```

## parses: tree

```
Document[0,164]
  childNodes: Element[37,109] name="svg" name[38,41] content[79,103] startTag[37,79] endTag[103,109]
    attributes: Attribute[42,76] name="xmlns" value="http://www.w3.org/2000/svg" name[42,47] value[49,75]
    childNodes[0]: Text[79,81] value="  "
    childNodes[1]: Element[81,101] name="rect" selfClosing name[82,86] content[101,101] startTag[81,101]
      attributes: Attribute[89,98] name="width" value="1" name[89,94] value[96,97]
    childNodes[2]: Text[101,103] value="  "
```

## prints {"mode":"beautify"}: code

```
<svg xmlns='http://www.w3.org/2000/svg'>  <rect width='1'/>  </svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">  <rect width="1"/>  </svg>
```

## prints {"mode":"copy"}: code

```
a{background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'  >  <rect   width='1' />  </svg>")}b{background:url("data:text/css,a { color : red }")}
```
