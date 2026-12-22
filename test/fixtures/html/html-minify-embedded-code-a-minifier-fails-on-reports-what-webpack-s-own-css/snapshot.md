## tokenizes: tokens

```
open[0,7|1,6] text[7,18] close[18,26|20,25] attr[29,34|36,41|35,36|41,42]" open[26,43|27,28] text[43,44] close[44,48|46,47] attr[56,60|61,77] open[48,78|49,55] text[78,89] close[89,98|91,97] end=98
```

## parses: tree

```
Document[0,98]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,26] name="style" name[1,6] content[7,18] startTag[0,7] endTag[18,26]
        childNodes: Text[7,18] value="a { b : c }"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[26,48] name="p" name[27,28] content[43,44] startTag[26,43] endTag[44,48]
        attributes: Attribute[29,42] name="style" value="b : c" name[29,34] value[36,41]
        childNodes: Text[43,44] value="x"
      childNodes[1]: Element[48,98] name="script" name[49,55] content[78,89] startTag[48,78] endTag[89,98]
        attributes: Attribute[56,77] name="type" value="application/json" name[56,60] value[61,77]
        childNodes: Text[78,89] value="{ \"a\" : 1 }"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>a { b : c }</style><p style="b : c">x</p><script type="application/json"
  >{ "a" : 1 }</script
>
```

## prints {"mode":"minify"}: code

```
<style>a { b : c }</style><p style="b : c">x</p><script type=application/json>{ "a" : 1 }</script>
```

## prints {"mode":"copy"}: code

```
<style>a { b : c }</style><p style="b : c">x</p><script type=application/json>{ "a" : 1 }</script>
```

## prints {"print":"htmlMinify","renderEmbeddedSource":{"fixture":"failsOnCss"}}: code

```
<style>a { b : c }</style><p style="b : c">x</p><script type=application/json>{"a":1}</script>
── errors
Error: failing CSS minifier
Error: failing CSS minifier
```
