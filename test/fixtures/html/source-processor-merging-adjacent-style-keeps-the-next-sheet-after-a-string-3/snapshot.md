## tokenizes: tokens

```
open[0,7|1,6] text[7,32] close[32,40|34,39] open[40,47|41,46] text[47,59] close[59,67|61,66] end=67
```

## parses: tree

```
Document[0,67]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,40] name="style" name[1,6] content[7,32] startTag[0,7] endTag[32,40]
        childNodes: Text[7,32] value="a{content:\"x\n;color:blue}"
      childNodes[1]: Element[40,67] name="style" name[41,46] content[47,59] startTag[40,47] endTag[59,67]
        childNodes: Text[47,59] value="b{color:red}"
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
"<style>a{content:\"x\r;color:blue}</style><style>b{color:red}</style>"
```
