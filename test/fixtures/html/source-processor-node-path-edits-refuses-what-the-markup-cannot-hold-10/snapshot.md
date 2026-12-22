## tokenizes: tokens

```
open[0,7|1,6] text[7,8] close[8,16|10,15] end=16
```

## parses: tree

```
Document[0,16]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,16] name="style" name[1,6] content[7,8] startTag[0,7] endTag[8,16]
        childNodes: Text[7,8] value="a"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>a</style>
```

## prints {"mode":"beautify","visit":{"types":["Text"],"fields":["source"],"exit":false,"at":[{"type":"Text","do":"setValue","args":["b</style>"]}]}}: visits

```
Text[7,8] source="a" !setValue: html syntax: a <style>'s text cannot hold "</style"
```
