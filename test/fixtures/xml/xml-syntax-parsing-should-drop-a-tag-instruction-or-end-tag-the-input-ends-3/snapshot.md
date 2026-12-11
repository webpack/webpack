## tokenizes: tokens

```
open[0,3|1,2] text[3,4] end=7
```

## parses: tree

```
Document[0,7]
  childNodes: Element[0,7] name="r" name[1,2] content[3,7] startTag[0,3]
    childNodes: Text[3,4] value="x"
```

## prints {"mode":"beautify"}: code

```
<r>x</r>
```

## prints {"mode":"copy"}: code

```
<r>x</r
```
