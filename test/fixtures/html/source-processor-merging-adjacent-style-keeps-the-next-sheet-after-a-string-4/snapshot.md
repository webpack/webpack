## tokenizes: tokens

```
open[0,7|1,6] text[7,33] close[33,41|35,40] open[41,48|42,47] text[48,60] close[60,68|62,67] end=68
```

## parses: tree

```
Document[0,68]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,41] name="style" name[1,6] content[7,33] startTag[0,7] endTag[33,41]
        childNodes: Text[7,33] value="a{content:\"x\n;color:blue}"
      childNodes[1]: Element[41,68] name="style" name[42,47] content[48,60] startTag[41,48] endTag[60,68]
        childNodes: Text[48,60] value="b{color:red}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>a{content:"x
;color:blue}</style><style>b{color:red}</style>
```

## prints {"mode":"minify","mergeStyles":true,"renderEmbeddedSource":"builtin"}: code

```
<style>a{content:"x
;color:blue}b{color:red}</style>
```

## prints {"mode":"copy"}: code

```
"<style>a{content:\"x\r\n;color:blue}</style><style>b{color:red}</style>"
```
