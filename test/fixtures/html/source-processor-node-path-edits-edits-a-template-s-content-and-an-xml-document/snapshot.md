## tokenizes: tokens

```
open[0,10|1,9] open[10,13|11,12] text[13,14] close[14,18|16,17] close[18,29|20,28] end=29
```

## parses: tree

```
Document[0,29]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,29] name="template" name[1,9] content[10,18] startTag[0,10] endTag[18,29]
        content: DocumentFragment[0,0]
          childNodes: Element[10,18] name="p" name[11,12] content[13,14] startTag[10,13] endTag[14,18]
            childNodes: Text[13,14] value="a"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<template><p>a</p></template>
```

## prints {"mode":"minify"}: code

```
<template><p>a</template>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"p","do":"insert","args":["after","<i>b</i>"]}]}}: code

```
<template><p>a</p><i>b</i></template>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"p","do":"insert","args":["after","<i>b</i>"]}]}}: visits

```
Element[0,0]
Element[0,0]
Element[0,29]
Element[10,18] !insert
Element[29,37]
Element[0,0]
```

## prints {"mode":"beautify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"template","do":"insert","args":[{"Field":"childNodes"},"<i>b</i>",{"node":"content"}]}]}}: code

```
<template><p>a</p><i>b</i></template>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"exit":false,"at":[{"type":"Element","name":"template","do":"insert","args":[{"Field":"childNodes"},"<i>b</i>",{"node":"content"}]}]}}: visits

```
Element[0,0]
Element[0,0]
Element[0,29] !insert
Element[10,18]
Element[29,37]
Element[0,0]
```

## prints {"mode":"beautify","visit":{"types":["Element"],"fields":["source"],"exit":false,"at":[{"type":"Element","name":"template","do":"remove","args":[{"node":"content"}]}]}}: visits

```
Element[0,0] source=""
Element[0,0] source=""
Element[0,29] source="<template><p>a</p></template>" !remove: html syntax: a template's content follows from it; edit what the content holds
Element[10,18] source="<p>a</p>"
Element[0,0] source=""
```

## prints {"mode":"beautify","visit":{"types":["Element"],"fields":["source"],"exit":false,"at":[{"type":"Element","name":"template","do":"insert","args":["after",{"node":"content"}]}]}}: visits

```
Element[0,0] source=""
Element[0,0] source=""
Element[0,29] source="<template><p>a</p></template>" !insert: html syntax: moving the DocumentFragment would leave an Element's content empty
Element[10,18] source="<p>a</p>"
Element[0,0] source=""
```
