## tokenizes: tokens

```
open[0,5|1,4] open[5,13|6,12] open[13,21|14,20] text[21,22] close[22,28|24,27] text[28,29] end=29
```

## parses: tree

```
Document[0,29]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,29] name="div" name[1,4] content[5,29] startTag[0,5]
        childNodes: Element[5,29] name="select" name[6,12] content[13,29] startTag[5,13]
          childNodes: Element[13,29] name="option" name[14,20] content[21,29] startTag[13,21]
            childNodes: Text[21,29] value="aa"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[22,28]:unexpected-end-tag warning[29,29]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div><select><option>aa</option></select></div>
```

## prints {"mode":"minify"}: code

```
<div><select><option>aa</select></div>
```

## prints {"mode":"copy"}: code

```
<div><select><option>a</div>a
```
