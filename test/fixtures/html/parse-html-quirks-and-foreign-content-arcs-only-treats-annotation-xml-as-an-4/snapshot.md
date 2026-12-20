## tokenizes: tokens

```
open[0,6|1,5] open[6,22|7,21] open[22,25|23,24] text[25,26] close[26,30|28,29] close[30,47|32,46] close[47,54|49,53] end=54
```

## parses: tree

```
Document[0,54]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,22] name="math" mathml name[1,5] content[6,22] startTag[0,6]
        childNodes: Element[6,22] name="annotation-xml" mathml name[7,21] content[22,22] startTag[6,22]
      childNodes[1]: Element[22,30] name="p" name[23,24] content[25,26] startTag[22,25] endTag[26,30]
        childNodes: Text[25,26] value="b"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[22,25]:unexpected-html-element-in-foreign-content warning[30,47]:unexpected-end-tag warning[47,54]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<math><annotation-xml></annotation-xml></math><p>b</p>
```

## prints {"mode":"minify"}: code

```
<math><annotation-xml></annotation-xml></math><p>b
```

## prints {"mode":"copy"}: code

```
<math><annotation-xml><p>b</p></annotation-xml></math>
```
