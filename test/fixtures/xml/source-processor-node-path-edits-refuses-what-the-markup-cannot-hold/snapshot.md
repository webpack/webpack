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

## prints {"xml":true,"mode":"minify"}: code

```
<a><?pi data?></a>
```
