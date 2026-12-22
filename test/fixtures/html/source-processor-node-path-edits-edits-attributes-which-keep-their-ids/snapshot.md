## tokenizes: tokens

```
attr[3,5|6,7] attr[8,13|14,15] open[0,16|1,2] text[16,17] close[17,21|19,20] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="p" name[1,2] content[16,17] startTag[0,16] endTag[17,21]
        attributes[0]: Attribute[3,7] name="id" value="a" name[3,5] value[6,7]
        attributes[1]: Attribute[8,15] name="class" value="b" name[8,13] value[14,15]
        childNodes: Text[16,17] value="x"
```

## parses: errors

```
warning[0,16]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p id="a" class="b">x</p>
```

## prints {"mode":"minify"}: code

```
<p id=a class=b>x
```

## prints {"mode":"copy"}: code

```
<p id=a class=b>x</p>
```

## prints {"mode":"minify","visit":{"types":["Element"],"exit":false,"fields":["fieldCount:attributes"],"at":[{"type":"Element","name":"p","do":"remove","args":[{"node":"attributes:0"}]},{"type":"Element","name":"p","do":"insert","args":[{"Field":"attributes"},"title=t"]},{"type":"Element","name":"p","do":"insert","args":["before",{"node":"attributes:1"},{"node":"attributes:0"}]}]}}: code

```
<p title=t class=b>x
```

## prints {"mode":"minify","visit":{"types":["Element"],"exit":false,"fields":["fieldCount:attributes"],"at":[{"type":"Element","name":"p","do":"remove","args":[{"node":"attributes:0"}]},{"type":"Element","name":"p","do":"insert","args":[{"Field":"attributes"},"title=t"]},{"type":"Element","name":"p","do":"insert","args":["before",{"node":"attributes:1"},{"node":"attributes:0"}]}]}}: visits

```
Element[0,0] fieldCount:attributes=0
Element[0,0] fieldCount:attributes=0
Element[0,0] fieldCount:attributes=0
Element[0,21] fieldCount:attributes=2 !remove !insert !insert
```
