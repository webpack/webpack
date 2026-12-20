## tokenizes: tokens

```
open[0,5|1,4] text[5,23] open[23,29|24,27|27,28]/ text[29,30] close[30,36|32,35] text[36,37] end=37
```

## parses: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,36] name="foo" name[1,4] content[5,30] startTag[0,5] endTag[30,36]
        childNodes[0]: Text[5,23] value="\n                 "
        childNodes[1]: Element[23,36] name="bar" name[24,27] content[29,36] startTag[23,29]
          childNodes: Text[29,30] value="\n"
      childNodes[1]: Text[36,37] value="\n"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[23,29]:non-void-html-element-start-tag-with-trailing-solidus warning[30,36]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<foo>
                 <bar />
</bar></foo>

```

## prints {"mode":"minify"}: code

```
<foo>
                 <bar>
</bar></foo>

```

## prints {"mode":"copy"}: code

```
<foo>
                 <bar/>
</foo>

```
