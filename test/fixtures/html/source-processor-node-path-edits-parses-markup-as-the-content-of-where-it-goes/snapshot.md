## tokenizes: tokens

```
open[0,7|1,6] open[7,11|8,10] open[11,15|12,14] text[15,16] close[16,21|18,20] close[21,26|23,25] close[26,34|28,33] end=34
```

## parses: tree

```
Document[0,34]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,34] name="table" name[1,6] content[7,26] startTag[0,7] endTag[26,34]
        childNodes: Element[7,26] name="tbody" name[8,10] content[11,26]
          childNodes: Element[7,21] name="tr" name[8,10] content[11,21] startTag[7,11]
            childNodes: Element[11,21] name="td" name[12,14] content[15,16] startTag[11,15] endTag[16,21]
              childNodes: Text[15,16] value="a"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<table><tr><td>a</td></tr></table>
```

## prints {"mode":"minify"}: code

```
<table><tr><td>a</table>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"tr","do":"insert","args":[{"Field":"childNodes"},"<td>b</td>"]}]}}: code

```
<table><tr><td>a</td><td>b</td></tr></table>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"tr","do":"insert","args":[{"Field":"childNodes"},"<td>b</td>"]}]}}: visits

```
Element[0,0]
Element[0,0]
Element[0,0]
Element[0,34]
Element[7,26]
Element[7,21] !insert
Element[11,21]
Element[34,44]
```
