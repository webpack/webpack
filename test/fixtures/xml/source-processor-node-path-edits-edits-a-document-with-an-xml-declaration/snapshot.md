## tokenizes: tokens

```
comment[0,21|2,19|0,2]<? open[21,24|22,23] open[24,28|25,26|26,27]/ close[28,32|30,31] end=32
```

## parses: tree

```
Document[0,32]
  childNodes[0]: ProcessingInstruction[0,21] name="xml" value="version=\"1.0\""
  childNodes[1]: Element[21,32] name="a" name[22,23] content[24,28] startTag[21,24] endTag[28,32]
    childNodes: Element[24,28] name="b" selfClosing name[25,26] content[28,28] startTag[24,28]
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0"?><a><b/></a>
```

## prints {"mode":"minify"}: code

```
<a><b/></a>
```

## prints {"mode":"minify","visit":{"types":["Document"],"fields":["source"],"exit":false,"at":[{"type":"Document","do":"insert","args":[{"Field":"childNodes"},"<b/>"]}]}}: code

```
<a><b/></a>
```

## prints {"mode":"minify","visit":{"types":["Document"],"fields":["source"],"exit":false,"at":[{"type":"Document","do":"insert","args":[{"Field":"childNodes"},"<b/>"]}]}}: visits

```
Document[0,32] source="<?xml version=\"1.0\"?><a><b/></a>" !insert: xml syntax: a Document holds one element
```

## prints {"mode":"minify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"b","do":"setName","args":["c"]}]}}: code

```
<a><c/></a>
```

## prints {"mode":"minify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"b","do":"setName","args":["c"]}]}}: visits

```
Element[21,32]
Element[24,28] !setName
```

## prints {"mode":"beautify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"b","do":"setName","args":["c"]}]}}: code

```
<?xml version="1.0"?><a><c/></a>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"b","do":"setName","args":["c"]}]}}: visits

```
Element[21,32]
Element[24,28] !setName
```
