## tokenizes: tokens

```
open[0,9|1,8] close[9,19|11,18] text[19,20] open[20,29|21,28] close[29,39|31,38] text[39,40] end=40
```

## parses: tree

```
Document[0,40]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,19] name="app-foo" name[1,8] content[9,9] startTag[0,9] endTag[9,19]
      childNodes[1]: Text[19,20] value="\n"
      childNodes[2]: Element[20,39] name="app-bar" name[21,28] content[29,29] startTag[20,29] endTag[29,39]
      childNodes[3]: Text[39,40] value="\n"
```

## parses: errors

```
warning[0,9]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<app-foo></app-foo>
<app-bar></app-bar>

```
