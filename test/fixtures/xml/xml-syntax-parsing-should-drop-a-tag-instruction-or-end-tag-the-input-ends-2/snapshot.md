## tokenizes: tokens

```
open[0,3|1,2] text[3,4] end=13
```

## parses: tree

```
Document[0,13]
  childNodes: Element[0,13] name="r" name[1,2] content[3,13] startTag[0,3]
    childNodes: Text[3,4] value="x"
```

## prints {"mode":"beautify"}: code

```
<r>x</r>
```

## prints {"mode":"copy"}: code

```
<r>x<?pi data
```
