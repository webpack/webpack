## tokenizes: tokens

```
open[0,5|1,4] open[5,8|6,7] close[8,12|10,11] close[12,18|14,17] open[18,24|19,23] open[24,30|25,29] open[30,34|31,33] text[34,35] close[35,40|37,39] close[40,47|42,46] close[47,54|49,53] end=54
```

## parses: tree

```
Document[0,54]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,18] name="svg" svg name[1,4] content[5,12] startTag[0,5] endTag[12,18]
        childNodes: Element[5,12] name="g" svg name[6,7] content[8,8] startTag[5,8] endTag[8,12]
      childNodes[1]: Element[18,54] name="math" mathml name[19,23] content[24,47] startTag[18,24] endTag[47,54]
        childNodes: Element[24,47] name="mrow" mathml name[25,29] content[30,40] startTag[24,30] endTag[40,47]
          childNodes: Element[30,40] name="mi" mathml name[31,33] content[34,35] startTag[30,34] endTag[35,40]
            childNodes: Text[34,35] value="x"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg><g></g></svg><math><mrow><mi>x</mi></mrow></math>
```

## prints {"mode":"minify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"g","do":"insert","args":[{"Field":"childNodes"},"<rect/>"]},{"type":"Element","name":"mrow","do":"insert","args":[{"Field":"childNodes"},"<mn>1</mn>"]},{"type":"Element","name":"mi","do":"insert","args":[{"Field":"attributes"},"class=b"]}]}}: code

```
<svg><g><rect/></g></svg><math><mrow><mi class=b>x</mi><mn>1</mn></mrow></math>
```

## prints {"mode":"minify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"g","do":"insert","args":[{"Field":"childNodes"},"<rect/>"]},{"type":"Element","name":"mrow","do":"insert","args":[{"Field":"childNodes"},"<mn>1</mn>"]},{"type":"Element","name":"mi","do":"insert","args":[{"Field":"attributes"},"class=b"]}]}}: visits

```
Element[0,0]
Element[0,0]
Element[0,0]
Element[0,18]
Element[5,12] !insert
Element[54,61]
Element[18,54]
Element[24,47] !insert
Element[30,40] !insert
Element[61,71]
```
