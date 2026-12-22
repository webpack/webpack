## tokenizes: tokens

```
attr[3,8|10,11|9,10|11,12]' attr[13,19|-1,-1] open[0,20|1,2] text[20,21] close[21,25|23,24] end=25
```

## parses: tree

```
Document[0,25]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,25] name="p" name[1,2] content[20,21] startTag[0,20] endTag[21,25]
        attributes[0]: Attribute[3,12] name="title" value="x" name[3,8] value[10,11]
        attributes[1]: Attribute[13,19] name="hidden" name[13,19]
        childNodes: Text[20,21] value="y"
```

## parses: errors

```
warning[0,20]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p title="x" hidden>y</p>
```

## prints {"mode":"minify"}: code

```
<p title=x hidden>y
```

## prints {"mode":"copy"}: code

```
<p title='x' hidden>y</p>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"p","do":"setName","args":["alt",{"node":"attributes"}]}]}}: code

```
<p alt="x" hidden>y</p>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"p","do":"setName","args":["alt",{"node":"attributes"}]}]}}: visits

```
Element[0,0]
Element[0,0]
Element[0,0]
Element[0,25] !setName
```

## prints {"mode":"minify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"p","do":"setName","args":["alt",{"node":"attributes"}]}]}}: code

```
<p alt=x hidden>y
```

## prints {"mode":"minify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"p","do":"setName","args":["alt",{"node":"attributes"}]}]}}: visits

```
Element[0,0]
Element[0,0]
Element[0,0]
Element[0,25] !setName
```
