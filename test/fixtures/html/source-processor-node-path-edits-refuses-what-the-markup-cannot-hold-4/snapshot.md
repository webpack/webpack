## tokenizes: tokens

```
attr[3,4|5,6] open[0,7|1,2] text[7,8] close[8,12|10,11] end=12
```

## parses: tree

```
Document[0,12]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,12] name="p" name[1,2] content[7,8] startTag[0,7] endTag[8,12]
        attributes: Attribute[3,6] name="a" value="1" name[3,4] value[5,6]
        childNodes: Text[7,8] value="x"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p a="1">x</p>
```

## prints {"mode":"minify"}: code

```
<p a=1>x
```

## prints {"mode":"copy"}: code

```
<p a=1>x</p>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"fields":["source"],"exit":false,"at":[{"type":"Element","name":"p","do":"insert","args":[{"Field":"attributes"},"b=2"]},{"type":"Element","name":"p","do":"setName","args":["a",{"node":"attributes:1"}]}]}}: code

```
<p a="1" b="2">x</p>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"fields":["source"],"exit":false,"at":[{"type":"Element","name":"p","do":"insert","args":[{"Field":"attributes"},"b=2"]},{"type":"Element","name":"p","do":"setName","args":["a",{"node":"attributes:1"}]}]}}: visits

```
Element[0,0] source=""
Element[0,0] source=""
Element[0,0] source=""
Element[0,12] source="<p a=1>x</p>" !insert !setName: html syntax: an Element holds one attribute named a
```

## prints {"mode":"beautify","visit":{"types":["Element"],"fields":["source"],"exit":false,"at":[{"type":"Element","name":"p","do":"setName","args":["a=",{"node":"attributes"}]}]}}: visits

```
Element[0,0] source=""
Element[0,0] source=""
Element[0,0] source=""
Element[0,12] source="<p a=1>x</p>" !setName: html syntax: "a=" is no attribute name
```

## prints {"mode":"beautify","visit":{"types":["Element"],"fields":["source"],"exit":false,"at":[{"type":"Element","name":"p","do":"setFlag","args":[{"Flag":"svg"},true,{"node":"attributes"}]}]}}: visits

```
Element[0,0] source=""
Element[0,0] source=""
Element[0,0] source=""
Element[0,12] source="<p a=1>x</p>" !setFlag: html syntax: an Attribute has no flag 2
```

## prints {"mode":"beautify","visit":{"types":["Element"],"fields":["source"],"exit":false,"at":[{"type":"Element","name":"p","do":"insert","args":[{"Field":"attributes"},0]}]}}: visits

```
Element[0,0] source=""
Element[0,0] source=""
Element[0,0] source=""
Element[0,12] source="<p a=1>x</p>" !insert: html syntax: an Element's attributes hold no hole
```

## prints {"mode":"beautify","visit":{"types":["Element"],"fields":["source"],"exit":false,"at":[{"type":"Element","name":"p","do":"insert","args":[{"Field":"attributes"},{"node":"childNodes"}]}]}}: visits

```
Element[0,0] source=""
Element[0,0] source=""
Element[0,0] source=""
Element[0,12] source="<p a=1>x</p>" !insert: html syntax: an Element's attributes hold no Text
```

## prints {"mode":"beautify","visit":{"types":["Element"],"fields":["source"],"exit":false,"at":[{"type":"Element","name":"p","do":"insert","args":[{"Field":"attributes"},"a=2"]}]}}: visits

```
Element[0,0] source=""
Element[0,0] source=""
Element[0,0] source=""
Element[0,12] source="<p a=1>x</p>" !insert: html syntax: an Element holds one attribute named a
```

## prints {"mode":"beautify","visit":{"types":["Element"],"fields":["source"],"exit":false,"at":[{"type":"Element","name":"p","do":"insert","args":[{"Field":"childNodes"},{"node":"attributes"}]}]}}: visits

```
Element[0,0] source=""
Element[0,0] source=""
Element[0,0] source=""
Element[0,12] source="<p a=1>x</p>" !insert: html syntax: an Element's childNodes hold no Attribute
```
