## tokenizes: tokens

```
open[0,5|1,4] open[5,12|6,10|10,11]/ close[12,18|14,17] open[18,24|19,23] open[24,28|25,27] text[28,29] close[29,34|31,33] close[34,41|36,40] end=41
```

## parses: tree

```
Document[0,41]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,18] name="svg" svg name[1,4] content[5,12] startTag[0,5] endTag[12,18]
        childNodes: Element[5,12] name="path" svg selfClosing name[6,10] content[12,12] startTag[5,12]
      childNodes[1]: Element[18,41] name="math" mathml name[19,23] content[24,34] startTag[18,24] endTag[34,41]
        childNodes: Element[24,34] name="mi" mathml name[25,27] content[28,29] startTag[24,28] endTag[29,34]
          childNodes: Text[28,29] value="x"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg><path /></svg><math><mi>x</mi></math>
```

## prints {"mode":"minify"}: code

```
<svg><path/></svg><math><mi>x</mi></math>
```

## prints {"mode":"copy"}: code

```
<svg><path/></svg><math><mi>x</mi></math>
```
