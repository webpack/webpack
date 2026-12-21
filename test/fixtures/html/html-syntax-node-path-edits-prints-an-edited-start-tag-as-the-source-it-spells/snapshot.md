## tokenizes: tokens

```
attr[6,8|10,11|9,10|11,12]' attr[15,20|22,23|21,22|23,24]" open[0,25|1,4] text[25,26] close[26,32|28,31] end=32
```

## parses: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,32] name="div" name[1,4] content[25,26] startTag[0,25] endTag[26,32]
        attributes[0]: Attribute[6,12] name="id" value="a" name[6,8] value[10,11]
        attributes[1]: Attribute[15,24] name="class" value="b" name[15,20] value[22,23]
        childNodes: Text[25,26] value="x"
```

## parses: errors

```
warning[0,25]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div id="a" class="b">x</div>
```

## prints {"mode":"minify"}: code

```
<div id=a class=b>x</div>
```

## prints {"mode":"copy"}: code

```
<div  id='a'   class="b">x</div>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"div","do":"setName","args":["section"]}]}}: code

```
<section id="a" class="b">x</section>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"div","do":"setName","args":["section"]}]}}: visits

```
Element[0,0]
Element[0,0]
Element[0,0]
Element[0,32] !setName
```

## prints {"mode":"beautify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"div","do":"setValue","args":["z\"q",{"node":"attributes"}]}]}}: code

```
<div id='z"q' class="b">x</div>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"div","do":"setValue","args":["z\"q",{"node":"attributes"}]}]}}: visits

```
Element[0,0]
Element[0,0]
Element[0,0]
Element[0,32] !setValue
```

## prints {"mode":"minify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"div","do":"setName","args":["section"]}]}}: code

```
<section id=a class=b>x</section>
```

## prints {"mode":"minify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"div","do":"setName","args":["section"]}]}}: visits

```
Element[0,0]
Element[0,0]
Element[0,0]
Element[0,32] !setName
```

## prints {"mode":"minify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"div","do":"setValue","args":["z\"q",{"node":"attributes"}]}]}}: code

```
<div id='z"q' class=b>x</div>
```

## prints {"mode":"minify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"div","do":"setValue","args":["z\"q",{"node":"attributes"}]}]}}: visits

```
Element[0,0]
Element[0,0]
Element[0,0]
Element[0,32] !setValue
```
