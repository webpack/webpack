## tokenizes: tokens

```
open[0,6|1,5] attr[22,30|32,41|31,32|41,42]" open[6,43|7,21] open[43,48|44,47] text[48,49] close[49,55|51,54] close[55,72|57,71] close[72,79|74,78] end=79
```

## parses: tree

```
Document[0,79]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,79] name="math" mathml name[1,5] content[6,72] startTag[0,6] endTag[72,79]
        childNodes: Element[6,72] name="annotation-xml" mathml name[7,21] content[43,55] startTag[6,43] endTag[55,72]
          attributes: Attribute[22,42] name="encoding" value="text/html" name[22,30] value[32,41]
          childNodes: Element[43,55] name="div" name[44,47] content[48,49] startTag[43,48] endTag[49,55]
            childNodes: Text[48,49] value="x"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<math><annotation-xml encoding="text/html"><div>x</div></annotation-xml></math>
```

## prints {"mode":"minify"}: code

```
<math><annotation-xml encoding=text/html><div>x</div></annotation-xml></math>
```
