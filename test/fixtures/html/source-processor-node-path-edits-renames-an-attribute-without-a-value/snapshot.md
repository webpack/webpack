## tokenizes: tokens

```
attr[3,4|-1,-1] open[0,5|1,2] text[5,6] close[6,10|8,9] attr[13,14|16,16|15,16|16,17]" open[10,18|11,12] text[18,19] close[19,23|21,22] end=23
```

## parses: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,10] name="p" name[1,2] content[5,6] startTag[0,5] endTag[6,10]
        attributes: Attribute[3,4] name="a" name[3,4]
        childNodes: Text[5,6] value="x"
      childNodes[1]: Element[10,23] name="p" name[11,12] content[18,19] startTag[10,18] endTag[19,23]
        attributes: Attribute[13,17] name="a" name[13,14] value[16,16]
        childNodes: Text[18,19] value="y"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p a>x</p><p a="">y</p>
```

## prints {"mode":"minify"}: code

```
<p a>x<p a>y
```

## prints {"mode":"minify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","index":0,"nth":0,"do":"setName","args":["hidden",-1]},{"type":"Element","nth":1,"do":"setName","args":["hidden",-2]}]}}: code

```
<p hidden>x<p hidden>y
```

## prints {"mode":"minify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","index":0,"nth":0,"do":"setName","args":["hidden",-1]},{"type":"Element","nth":1,"do":"setName","args":["hidden",-2]}]}}: visits

```
Element[0,0] !setName
Element[0,0] !setName
Element[0,0]
Element[0,10]
Element[10,23]
```

## prints {"mode":"beautify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","index":0,"nth":0,"do":"setName","args":["hidden",-1]},{"type":"Element","nth":1,"do":"setName","args":["hidden",-2]}]}}: code

```
<p hidden>x</p><p hidden="">y</p>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","index":0,"nth":0,"do":"setName","args":["hidden",-1]},{"type":"Element","nth":1,"do":"setName","args":["hidden",-2]}]}}: visits

```
Element[0,0] !setName
Element[0,0] !setName
Element[0,0]
Element[0,10]
Element[10,23]
```
