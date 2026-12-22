## tokenizes: tokens

```
open[0,5|1,4] text[5,6] close[6,12|8,11] end=12
```

## parses: tree

```
Document[0,12]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,12] name="div" name[1,4] content[5,6] startTag[0,5] endTag[6,12]
        childNodes: Text[5,6] value="a"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div>a</div>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"fields":["source"],"exit":false,"at":[{"type":"Element","name":"div","do":"setName","args":["br"]}]}}: visits

```
Element[0,0] source=""
Element[0,0] source=""
Element[0,0] source=""
Element[0,12] source="<div>a</div>" !setName: html syntax: a <div> cannot be renamed to "br", whose content reads otherwise; replace it instead
```

## prints {"mode":"beautify","visit":{"types":["Element"],"fields":["source"],"exit":false,"at":[{"type":"Element","name":"div","do":"setName","args":["a b"]}]}}: visits

```
Element[0,0] source=""
Element[0,0] source=""
Element[0,0] source=""
Element[0,12] source="<div>a</div>" !setName: html syntax: "a b" is no element name
```

## prints {"mode":"beautify","visit":{"types":["Element"],"fields":["source"],"exit":false,"at":[{"type":"Element","name":"div","do":"setName","args":["template"]}]}}: visits

```
Element[0,0] source=""
Element[0,0] source=""
Element[0,0] source=""
Element[0,12] source="<div>a</div>" !setName: html syntax: a <div> cannot be renamed to "template", whose content reads otherwise; replace it instead
```
