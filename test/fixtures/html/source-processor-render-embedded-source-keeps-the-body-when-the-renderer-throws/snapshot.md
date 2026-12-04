## tokenizes: tokens

```
open[0,7|1,6] text[7,20] close[20,28|22,27] end=28
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,28] name="style" name[1,6] content[7,20] startTag[0,7] endTag[20,28]
        childNodes: Text[7,20] value=".a{color:red}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<style>.a{color:red}</style>
```

## prints {"mode":"minify","renderEmbeddedSource":"throws"}: code

```
<style>.a{color:red}</style>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<style>.a{color:red}</style>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/embedded-stylesheet:".a{color:red}"
```
