## tokenizes: tokens

```
open[0,6|1,5] attr[22,30|31,40] open[6,41|7,21] open[41,45|42,43|43,44]/ warning[46,46]:eof-before-tag-name text[45,46] end=46
```

## parses: tree

```
Document[0,46]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,46] name="math" mathml name[1,5] content[6,46] startTag[0,6]
        childNodes: Element[6,46] name="annotation-xml" mathml name[7,21] content[41,46] startTag[6,41]
          attributes: Attribute[22,40] name="encoding" value="text/html" name[22,30] value[31,40]
          childNodes: Element[41,46] name="a" name[42,43] content[45,46] startTag[41,45]
            childNodes: Text[45,46] value="<"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[41,45]:non-void-html-element-start-tag-with-trailing-solidus warning[46,46]:eof-before-tag-name warning[46,46]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<math><annotation-xml encoding="text/html"><a />&lt;</a></annotation-xml></math>
```

## prints {"mode":"minify"}: code

```
<math><annotation-xml encoding=text/html><a><</a></annotation-xml></math>
```

## prints {"mode":"copy"}: code

```
<math><annotation-xml encoding=text/html><a/><
```
