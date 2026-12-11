## tokenizes: tokens

```
open[0,7|1,6] text[7,8] close[8,16|10,15] open[16,24|17,23] close[24,33|26,32] attr[36,41|43,44|42,43|44,45]" open[33,46|34,35] close[46,50|48,49] end=50
```

## parses: tree

```
Document[0,50]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,16] name="style" name[1,6] content[7,8] startTag[0,7] endTag[8,16]
        childNodes: Text[7,8] value=" "
      childNodes[1]: Element[16,33] name="script" name[17,23] content[24,24] startTag[16,24] endTag[24,33]
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[33,50] name="p" name[34,35] content[46,46] startTag[33,46] endTag[46,50]
        attributes: Attribute[36,45] name="style" value=" " name[36,41] value[43,44]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style> </style><script></script><p style=" "></p>
```

## prints {"mode":"minify"}: code

```
<style> </style><script></script><p style=" ">
```

## prints {"mode":"minify","renderEmbeddedSource":"decline"}: code

```
<style> </style><script></script><p style=" ">
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<style> </style><script></script><p style=" ">
```
