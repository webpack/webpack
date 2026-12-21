## tokenizes: tokens

```
open[0,7|1,6] text[7,18] close[18,26|20,25] attr[29,34|36,41|35,36|41,42]" open[26,43|27,28] text[43,44] close[44,48|46,47] end=48
```

## parses: tree

```
Document[0,48]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,26] name="style" name[1,6] content[7,18] startTag[0,7] endTag[18,26]
        childNodes: Text[7,18] value="a { b : c }"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[26,48] name="p" name[27,28] content[43,44] startTag[26,43] endTag[44,48]
        attributes: Attribute[29,42] name="style" value="b : c" name[29,34] value[36,41]
        childNodes: Text[43,44] value="x"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>a { b : c }</style><p style="b : c">x</p>
```

## prints {"mode":"minify"}: code

```
<style>a { b : c }</style><p style="b : c">x
```

## prints {"print":"htmlMinify","renderEmbeddedSource":{"name":"answers","options":{"css":"a{b:'</style><b>x</b>'}"}}}: code

```
<style>a { b : c }</style><p style="a{b:'</style><b>x</b>'}">x
```
