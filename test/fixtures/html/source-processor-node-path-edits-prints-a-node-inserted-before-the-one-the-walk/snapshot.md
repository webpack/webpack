## tokenizes: tokens

```
open[0,3|1,2] text[3,4] close[4,8|6,7] open[8,11|9,10] text[11,12] close[12,16|14,15] end=16
```

## parses: tree

```
Document[0,16]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,8] name="p" name[1,2] content[3,4] startTag[0,3] endTag[4,8]
        childNodes: Text[3,4] value="x"
      childNodes[1]: Element[8,16] name="p" name[9,10] content[11,12] startTag[8,11] endTag[12,16]
        childNodes: Text[11,12] value="y"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p>x</p><p>y</p>
```

## prints {"mode":"minify"}: code

```
<p>x<p>y
```

## prints {"mode":"beautify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"p","do":"insert","args":["before","<hr>"]}]}}: code

```
<hr /><p>x</p><hr /><p>y</p>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"p","do":"insert","args":["before","<hr>"]}]}}: visits

```
Element[0,0]
Element[0,0]
Element[0,0]
Element[0,8] !insert
Element[16,20]
Element[8,16] !insert
Element[20,24]
```
