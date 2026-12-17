## tokenizes: tokens

```
open[0,4|1,3] text[4,6] open[6,12|7,11] text[12,13] open[13,18|14,17] text[18,19] close[19,25|21,24] close[25,32|27,31] text[32,34] end=34
```

## parses: tree

```
Document[0,34]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,4] name="br" selfClosing name[1,3] content[4,4] startTag[0,4]
      childNodes[1]: Text[4,6] value="BC"
      childNodes[2]: Element[6,12] name="form" name[7,11] content[12,12] startTag[6,12]
        childNodes[0]: Text[12,13] value="D"
        childNodes[1]: Element[13,25] name="div" name[14,17] content[18,19] startTag[13,18] endTag[19,25]
          childNodes: Text[18,19] value="E"
      childNodes[3]: Text[32,34] value="FG"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<br />BC<form>D<div>E</div></form>FG
```

## parses {"options":{"fragmentContext":"template","scripting":true}}: tree

```
Document[0,34]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,4] name="br" selfClosing name[1,3] content[4,4] startTag[0,4]
    childNodes[1]: Text[4,6] value="BC"
    childNodes[2]: Element[6,32] name="form" name[7,11] content[12,25] startTag[6,12] endTag[25,32]
      childNodes[0]: Text[12,13] value="D"
      childNodes[1]: Element[13,25] name="div" name[14,17] content[18,19] startTag[13,18] endTag[19,25]
        childNodes: Text[18,19] value="E"
    childNodes[3]: Text[32,34] value="FG"
```

## prints {"mode":"minify"}: code

```
<br>BC<form>D<div>E</div></form>FG
```

## prints {"mode":"copy"}: code

```
<br>BC<form>D<div>E</div></form>FG
```
