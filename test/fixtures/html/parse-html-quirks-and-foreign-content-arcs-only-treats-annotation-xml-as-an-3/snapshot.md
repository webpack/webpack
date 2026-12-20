## tokenizes: tokens

```
open[0,6|1,5] attr[22,30|32,42|31,32|42,43]" open[6,44|7,21] open[44,47|45,46] text[47,48] close[48,52|50,51] close[52,69|54,68] close[69,76|71,75] end=76
```

## parses: tree

```
Document[0,76]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,44] name="math" mathml name[1,5] content[6,44] startTag[0,6]
        childNodes: Element[6,44] name="annotation-xml" mathml name[7,21] content[44,44] startTag[6,44]
          attributes: Attribute[22,43] name="encoding" value="text/plain" name[22,30] value[32,42]
      childNodes[1]: Element[44,52] name="p" name[45,46] content[47,48] startTag[44,47] endTag[48,52]
        childNodes: Text[47,48] value="b"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[44,47]:unexpected-html-element-in-foreign-content warning[52,69]:unexpected-end-tag warning[69,76]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<math><annotation-xml encoding="text/plain"></annotation-xml></math><p>b</p>
```

## prints {"mode":"minify"}: code

```
<math><annotation-xml encoding=text/plain></annotation-xml></math><p>b
```

## prints {"mode":"copy"}: code

```
<math><annotation-xml encoding="text/plain"><p>b</p></annotation-xml></math>
```
