## tokenizes: tokens

```
open[0,3|1,2] text[3,7] end=7
```

## parses: tree

```
Document[0,7]
  childNodes: Element[0,7] name="r" name[1,2] content[3,7] startTag[0,3]
    childNodes: Text[3,7] value="&amp"
```

## prints {"mode":"beautify"}: code

```
<r>&amp</r>
```

## prints {"mode":"minify"}: code

```
<r>&amp;amp</r>
```

## prints {"mode":"copy"}: code

```
<r>&amp
```
