## tokenizes: tokens

```
attr[7,11|13,21|12,13|21,22]" open[0,23|1,6] text[23,35] close[35,43|37,42] open[43,50|44,49] text[50,63] close[63,71|65,70] end=71
```

## parses: tree

```
Document[0,71]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,43] name="style" name[1,6] content[23,35] startTag[0,23] endTag[35,43]
        attributes: Attribute[7,22] name="type" value="text/css" name[7,11] value[13,21]
        childNodes: Text[23,35] value="a{color:red}"
      childNodes[1]: Element[43,71] name="style" name[44,49] content[50,63] startTag[43,50] endTag[63,71]
        childNodes: Text[50,63] value="b{color:#00f}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,23]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style type="text/css">a{color:red}</style><style>b{color:#00f}</style>
```

## prints {"mode":"minify"}: code

```
<style type=text/css>a{color:red}</style><style>b{color:#00f}</style>
```

## prints {"mode":"minify","mergeStyles":true,"removeRedundantAttributes":true,"renderEmbeddedSource":"builtin"}: code

```
<style>a{color:red}b{color:#00f}</style>
```

## prints {"mode":"minify","mergeStyles":true,"removeRedundantAttributes":false,"renderEmbeddedSource":"builtin"}: code

```
<style type=text/css>a{color:red}</style><style>b{color:#00f}</style>
```
