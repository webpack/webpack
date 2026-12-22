## tokenizes: tokens

```
open[0,3|1,2] text[3,26] close[26,30|28,29] text[30,31] end=31
```

## parses: tree

```
Document[0,31]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,30] name="p" name[1,2] content[3,26] startTag[0,3] endTag[26,30]
        childNodes: Text[3,26] value="{{  a  }} {{  b }}"
      childNodes[1]: Text[30,31] value="\n"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p>&#123;{  a  }} {{  b }}</p>

```

## prints {"mode":"minify","collapseWhitespace":true}: code

```
<p>&#123;{ a }} {{ b }}</p> 
```

## prints {"mode":"minify","collapseWhitespace":"all"}: code

```
<p>&#123;{ a }} {{ b }}
```
