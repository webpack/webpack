## tokenizes: tokens

```
open[0,7|1,6] text[7,21] close[21,29|23,28] open[29,36|30,35] text[36,54] close[54,62|56,61] end=62
```

## parses: tree

```
Document[0,62]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,29] name="style" name[1,6] content[7,21] startTag[0,7] endTag[21,29]
        childNodes: Text[7,21] value="a {color: red}"
      childNodes[1]: Element[29,62] name="style" name[30,35] content[36,54] startTag[29,36] endTag[54,62]
        childNodes: Text[36,54] value="b {color: #0000ff}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>a {color: red}</style><style>b {color: #0000ff}</style>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<style>a{color:red}</style><style>b{color:#00f}</style>
```
