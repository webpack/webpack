## tokenizes: tokens

```
open[0,5|1,4] open[5,11|6,10] text[11,12] close[12,19|14,18] text[19,20] close[20,26|22,25] end=26
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,26] name="div" name[1,4] content[5,20] startTag[0,5] endTag[20,26]
        childNodes[0]: Element[5,19] name="span" name[6,10] content[11,12] startTag[5,11] endTag[12,19]
          childNodes: Text[11,12] value="a"
        childNodes[1]: Text[19,20] value="b"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<div><span>a</span>b</div>
```

## parses {"entry":"SourceProcessor","visit":{"types":["Element","Text"],"fields":["name","value"]}}: visits

```
Element[0,0] name="html" value=""
Element[0,0] name="head" value=""
/Element
Element[0,0] name="body" value=""
Element[0,26] name="div" value=""
Element[5,19] name="span" value=""
Text[11,12] name="" value="a"
/Text
/Element
Text[19,20] name="" value="b"
/Text
/Element
/Element
/Element
```
