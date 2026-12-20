## tokenizes: tokens

```
attr[5,10|12,49|11,12|49,50]" open[0,51|1,4] close[51,57|53,56] text[57,58] end=58
```

## parses: tree

```
Document[0,58]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,57] name="div" name[1,4] content[51,51] startTag[0,51] endTag[51,57]
        attributes: Attribute[5,50] name="title" value="{{{x}}}" name[5,10] value[12,49]
      childNodes[1]: Text[57,58] value="\n"
```

## parses: errors

```
warning[0,51]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div title="&#123;&#123;&#123;x&#125;&#125;&#125;"></div>

```

## prints {"mode":"minify"}: code

```
<div title=&#123;&#123;{x}}}></div>

```
