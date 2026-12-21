## tokenizes: tokens

```
open[0,5|1,4] open[5,8|6,7] text[8,9] close[9,13|11,12] close[13,19|15,18] end=19
```

## parses: tree

```
Document[0,19]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,19] name="div" name[1,4] content[5,13] startTag[0,5] endTag[13,19]
        childNodes: Element[5,13] name="p" name[6,7] content[8,9] startTag[5,8] endTag[9,13]
          childNodes: Text[8,9] value="a"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div><p>a</p></div>
```

## prints {"mode":"minify"}: code

```
<div><p>a</div>
```

## prints {"visit":{"types":["Document","Element"],"fields":["source"],"at":[{"type":"Element","name":"p","do":"insert","args":["after","<q></q>"]}]}}: visits

```
Document[0,19] source="<div><p>a</p></div>"
Element[0,0] source=""
Element[0,0] source=""
/Element
Element[0,0] source=""
Element[0,19] source="<div><p>a</p></div>"
Element[5,13] source="<p>a</p>" !insert
/Element
Element[19,26] source="<q></q>"
/Element
/Element
/Element
/Element
/Document
```
