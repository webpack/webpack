## tokenizes: tokens

```
open[0,7|1,6] text[7,25] close[25,33|27,32] end=33
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,33] name="style" name[1,6] content[7,25] startTag[0,7] endTag[25,33]
        childNodes: Text[7,25] value=".a { color : red }"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<style>.a { color : red }</style>
```

## prints {"mode":"minify","renderEmbeddedSource":"as-written"}: code

```
<style>.a { color : red }</style>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<style>.a { color : red }</style>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/embedded-stylesheet:".a { color : red }"
```
