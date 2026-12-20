## tokenizes: tokens

```
open[0,7|1,6] text[7,22] close[22,30|24,29] open[30,37|31,36] text[37,40] close[40,48|42,47] end=48
```

## parses: tree

```
Document[0,48]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,30] name="style" name[1,6] content[7,22] startTag[0,7] endTag[22,30]
        childNodes: Text[7,22] value="a{content:\"\\\"\"}"
      childNodes[1]: Element[30,48] name="style" name[31,36] content[37,40] startTag[30,37] endTag[40,48]
        childNodes: Text[37,40] value="b{}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>a{content:"\""}</style><style>b{}</style>
```

## prints {"mode":"minify","mergeStyles":true}: code

```
<style>a{content:"\""}b{}</style>
```
