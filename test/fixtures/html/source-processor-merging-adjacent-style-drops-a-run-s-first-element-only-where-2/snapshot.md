## tokenizes: tokens

```
open[0,7|1,6] text[7,10] close[10,18|12,17] open[18,25|19,24] text[25,28] close[28,36|30,35] end=36
```

## parses: tree

```
Document[0,36]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,18] name="style" name[1,6] content[7,10] startTag[0,7] endTag[10,18]
        childNodes: Text[7,10] value="a{}"
      childNodes[1]: Element[18,36] name="style" name[19,24] content[25,28] startTag[18,25] endTag[28,36]
        childNodes: Text[25,28] value="b{}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>a{}</style><style>b{}</style>
```

## prints {"mode":"minify","mergeStyles":true,"removeEmptyElements":true,"renderEmbeddedSource":{"name":"answers","options":{"css":"b{c:\"d"}}}: code

```
<style>b{c:"d</style>
```

## prints {"mode":"minify","mergeStyles":true,"removeEmptyElements":true,"renderEmbeddedSource":"offers"}: code

```
<style>a{}b{}</style>
```

## prints {"mode":"minify","mergeStyles":true,"removeEmptyElements":true,"renderEmbeddedSource":"offers"}: offers

```
css/embedded-stylesheet:"a{}b{}"
```
