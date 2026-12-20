## tokenizes: tokens

```
open[0,7|1,6] text[7,22] close[22,30|24,29] open[30,37|31,36] text[37,50] close[50,58|52,57] end=58
```

## parses: tree

```
Document[0,58]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,30] name="style" name[1,6] content[7,22] startTag[0,7] endTag[22,30]
        childNodes: Text[7,22] value="a{color:red}/*x"
      childNodes[1]: Element[30,58] name="style" name[31,36] content[37,50] startTag[30,37] endTag[50,58]
        childNodes: Text[37,50] value="b{color:#00f}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>a{color:red}/*x</style><style>b{color:#00f}</style>
```

## prints {"mode":"minify","mergeStyles":true}: code

```
<style>a{color:red}/*x*/b{color:#00f}</style>
```

## prints {"mode":"minify","mergeStyles":true,"renderEmbeddedSource":"builtin"}: code

```
<style>a{color:red}b{color:#00f}</style>
```
