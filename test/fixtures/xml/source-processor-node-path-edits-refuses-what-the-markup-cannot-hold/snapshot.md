## tokenizes: tokens

```
open[0,3|1,2] comment[3,14|5,12|3,5]<? close[14,18|16,17] end=18
```

## parses: tree

```
Document[0,18]
  childNodes: Element[0,18] name="a" name[1,2] content[3,14] startTag[0,3] endTag[14,18]
    childNodes: ProcessingInstruction[3,14] name="pi" value="data"
```

## prints {"mode":"beautify"}: code

```
<a><?pi data?></a>
```

## prints {"mode":"minify","visit":{"types":["ProcessingInstruction"],"fields":["source"],"exit":false,"at":[{"type":"ProcessingInstruction","do":"setName","args":["a b"]}]}}: visits

```
ProcessingInstruction[3,14] source="<?pi data?>" !setName: xml syntax: "a b" is no processing instruction target
```

## prints {"mode":"minify","visit":{"types":["ProcessingInstruction"],"fields":["source"],"exit":false,"at":[{"type":"ProcessingInstruction","do":"setValue","args":["?>"]}]}}: visits

```
ProcessingInstruction[3,14] source="<?pi data?>" !setValue: xml syntax: "?>" cannot stand in a processing instruction
```
