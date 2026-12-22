## tokenizes: tokens

```
open[0,3|1,2] open[3,7|4,5|5,6]/ close[7,11|9,10] end=11
```

## parses: tree

```
Document[0,11]
  childNodes: Element[0,11] name="a" name[1,2] content[3,7] startTag[0,3] endTag[7,11]
    childNodes: Element[3,7] name="b" selfClosing name[4,5] content[7,7] startTag[3,7]
```

## prints {"mode":"beautify"}: code

```
<a><b/></a>
```

## prints {"mode":"minify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"b","do":"insert","args":["after","<c x='1'/>"]},{"type":"Element","name":"b","do":"setName","args":["d"]}]}}: code

```
<a><d/><c x="1"/></a>
```

## prints {"mode":"minify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"b","do":"insert","args":["after","<c x='1'/>"]},{"type":"Element","name":"b","do":"setName","args":["d"]}]}}: visits

```
Element[0,11]
Element[3,7] !insert !setName
Element[14,24]
```
