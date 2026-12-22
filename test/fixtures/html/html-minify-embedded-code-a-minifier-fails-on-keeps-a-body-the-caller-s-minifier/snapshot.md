## tokenizes: tokens

```
open[0,7|1,6] text[7,18] close[18,26|20,25] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,26] name="style" name[1,6] content[7,18] startTag[0,7] endTag[18,26]
        childNodes: Text[7,18] value="a { b : c }"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>a { b : c }</style>
```

## prints {"print":"htmlMinify","renderEmbeddedSource":{"fixture":"codeAndError"}}: code

```
<style>a { b : c }</style>
── errors
Error: failing CSS minifier
```
