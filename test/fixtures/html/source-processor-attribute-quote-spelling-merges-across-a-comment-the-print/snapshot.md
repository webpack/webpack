## tokenizes: tokens

```
open[0,7|1,6] text[7,20] close[20,28|22,27] comment[28,36|32,33|28,32]<!-- open[36,43|37,42] text[43,57] close[57,65|59,64] end=65
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,28] name="style" name[1,6] content[7,20] startTag[0,7] endTag[20,28]
        childNodes: Text[7,20] value=".a{color:red}"
      childNodes[1]: Comment[28,36] value="c"
      childNodes[2]: Element[36,65] name="style" name[37,42] content[43,57] startTag[36,43] endTag[57,65]
        childNodes: Text[43,57] value=".b{color:blue}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<style>.a{color:red}</style><style>.b{color:blue}</style>
```

## prints {"mode":"minify","mergeStyles":true,"transforms":{"comments":"all"}}: code

```
<style>.a{color:red}</style><!--c--><style>.b{color:blue}</style>
```

## prints {"mode":"minify","mergeStyles":true}: code

```
<style>.a{color:red}.b{color:blue}</style>
```
