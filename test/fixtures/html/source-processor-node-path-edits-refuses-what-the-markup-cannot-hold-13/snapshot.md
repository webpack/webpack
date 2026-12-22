## tokenizes: tokens

```
open[0,5|1,4] attr[15,29|31,35|30,31|35,36]" open[5,37|6,14] open[37,40|38,39] close[40,44|42,43] close[44,55|46,54] close[55,61|57,60] open[61,64|62,63] close[64,68|66,67] end=68
```

## parses: tree

```
Document[0,68]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,61] name="div" name[1,4] content[5,55] startTag[0,5] endTag[55,61]
        childNodes: Element[5,55] name="template" name[6,14] content[37,44] startTag[5,37] endTag[44,55]
          content: DocumentFragment[0,0]
            childNodes: Element[37,44] name="i" name[38,39] content[40,40] startTag[37,40] endTag[40,44]
          attributes: Attribute[15,36] name="shadowrootmode" value="open" name[15,29] value[31,35]
      childNodes[1]: Element[61,68] name="p" name[62,63] content[64,64] startTag[61,64] endTag[64,68]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div><template shadowrootmode="open"><i></i></template></div><p></p>
```

## prints {"mode":"minify"}: code

```
<div><template shadowrootmode=open><i></i></template></div><p>
```

## prints {"visit":{"types":["Element"],"fields":["source"],"exit":false,"at":[{"type":"Element","name":"p","do":"insert","args":[{"Field":"childNodes"},{"node":"parent childNodes childNodes"}]}]}}: visits

```
Element[0,0] source=""
Element[0,0] source=""
Element[0,0] source=""
Element[0,61] source="<div><template shadowrootmode=\"open\"><i></i></template></div>"
Element[5,55] source="<template shadowrootmode=\"open\"><i></i></template>"
Element[37,44] source="<i></i>"
Element[61,68] source="<p></p>" !insert: html syntax: a declarative shadow root stays on its host; remove the host instead
```
