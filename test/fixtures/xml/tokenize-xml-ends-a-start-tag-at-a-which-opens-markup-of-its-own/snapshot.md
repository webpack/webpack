## tokenizes: tokens

```
open[0,3|1,2] open[3,6|4,5] end=6
```

## parses: tree

```
Document[0,6]
  childNodes: Element[3,6] name="b" name[4,5] content[6,6] startTag[3,6]
```

## prints {"mode":"beautify"}: code

```
<b></b>
```

## prints {"mode":"minify"}: code

```
<b/>
```

## prints {"mode":"copy"}: code

```
<a <b>
```
