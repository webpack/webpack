## tokenizes: tokens

```
open[0,7|1,6] text[7,21] close[21,29|23,28] open[29,36|30,35] text[36,49] close[49,57|51,56] end=57
```

## parses: tree

```
Document[0,57]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,29] name="style" name[1,6] content[7,21] startTag[0,7] endTag[21,29]
        childNodes: Text[7,21] value="a{content:\"x\n}"
      childNodes[1]: Element[29,57] name="style" name[30,35] content[36,49] startTag[29,36] endTag[49,57]
        childNodes: Text[36,49] value="b{color:#00f}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>a{content:"x
}</style><style>b{color:#00f}</style>
```

## prints {"mode":"minify","mergeStyles":true,"renderEmbeddedSource":"builtin"}: code

```
<style>a{content:"x
}b{color:#00f}</style>
```
