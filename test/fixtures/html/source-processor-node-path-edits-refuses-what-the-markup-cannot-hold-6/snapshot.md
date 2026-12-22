## tokenizes: tokens

```
open[0,4|1,3] end=4
```

## parses: tree

```
Document[0,4]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,4] name="br" selfClosing name[1,3] content[4,4] startTag[0,4]
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<br />
```

## prints {"mode":"minify"}: code

```
<br>
```

## prints {"mode":"copy"}: code

```
<br>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"fields":["source"],"exit":false,"at":[{"type":"Element","name":"br","do":"insert","args":[{"Field":"childNodes"},"x"]}]}}: visits

```
Element[0,0] source=""
Element[0,0] source=""
Element[0,0] source=""
Element[0,4] source="<br>" !insert: html syntax: an Element <br> holds no children
```
