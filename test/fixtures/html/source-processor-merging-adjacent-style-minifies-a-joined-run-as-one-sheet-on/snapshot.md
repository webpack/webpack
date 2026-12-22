## tokenizes: tokens

```
open[0,7|1,6] text[7,19] close[19,27|21,26] open[27,34|28,33] text[34,35] close[35,43|37,42] open[43,50|44,49] text[50,62] close[62,70|64,69] end=70
```

## parses: tree

```
Document[0,70]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,27] name="style" name[1,6] content[7,19] startTag[0,7] endTag[19,27]
        childNodes: Text[7,19] value="a{color:red}"
      childNodes[1]: Element[27,43] name="style" name[28,33] content[34,35] startTag[27,34] endTag[35,43]
        childNodes: Text[34,35] value=" "
      childNodes[2]: Element[43,70] name="style" name[44,49] content[50,62] startTag[43,50] endTag[62,70]
        childNodes: Text[50,62] value="b{color:red}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>a{color:red}</style><style> </style><style>b{color:red}</style>
```

## prints {"print":"processAsync","mode":"minify","mergeStyles":true,"renderEmbeddedSource":"builtin"}: code

```
<style>a,b{color:red}</style>
```

## prints {"mode":"minify","mergeStyles":true,"renderEmbeddedSource":"offers"}: code

```
<style>a{color:red} b{color:red}</style>
```

## prints {"mode":"minify","mergeStyles":true,"renderEmbeddedSource":"offers"}: offers

```
css/embedded-stylesheet:"a{color:red} b{color:red}"
```
