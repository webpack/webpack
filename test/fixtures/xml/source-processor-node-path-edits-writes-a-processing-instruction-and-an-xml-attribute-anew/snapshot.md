## tokenizes: tokens

```
attr[3,4|6,7|5,6|7,8]" open[0,9|1,2] comment[9,20|11,18|9,11]<? close[20,24|22,23] end=24
```

## parses: tree

```
Document[0,24]
  childNodes: Element[0,24] name="a" name[1,2] content[9,20] startTag[0,9] endTag[20,24]
    attributes: Attribute[3,8] name="x" value="1" name[3,4] value[6,7]
    childNodes: ProcessingInstruction[9,20] name="pi" value="data"
```

## prints {"mode":"beautify"}: code

```
<a x="1"><?pi data?></a>
```

## prints {"xml":true,"mode":"minify","visit":{"types":["ProcessingInstruction"],"exit":false,"fields":["name","value"],"at":[{"type":"ProcessingInstruction","do":"setName","args":["q"]},{"type":"ProcessingInstruction","do":"setValue","args":["new"]}]}}: code

```
<a x="1"><?q new?></a>
```

## prints {"xml":true,"mode":"minify","visit":{"types":["ProcessingInstruction"],"exit":false,"fields":["name","value"],"at":[{"type":"ProcessingInstruction","do":"setName","args":["q"]},{"type":"ProcessingInstruction","do":"setValue","args":["new"]}]}}: visits

```
ProcessingInstruction[9,20] name="pi" value="data" !setName !setValue
```

## prints {"mode":"minify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","do":"setValue","args":["2&\"",{"node":"attributes:0"}]}]}}: code

```
<a x='2&amp;"'><?pi data?></a>
```

## prints {"mode":"minify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","do":"setValue","args":["2&\"",{"node":"attributes:0"}]}]}}: visits

```
Element[0,24] !setValue
```
