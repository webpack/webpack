## tokenizes: tokens

```
open[0,6|1,5] attr[11,20|22,26|21,22|26,27]" open[6,28|7,10] close[28,34|30,33] close[34,41|36,40] end=41
```

## parses: tree

```
Document[0,41]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,41] name="span" name[1,5] content[6,34] startTag[0,6] endTag[34,41]
        childNodes: Element[6,34] name="svg" svg name[7,10] content[28,28] startTag[6,28] endTag[28,34]
          attributes: Attribute[11,27] name="xmlns:svg" value="test" name[11,20] value[22,26]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<span><svg xmlns:svg="test"></svg></span>
```

## prints {"mode":"minify"}: code

```
<span><svg xmlns:svg=test></svg></span>
```
