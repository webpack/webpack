## tokenizes: tokens

```
open[0,7|1,6] text[7,17] close[17,25|19,24] open[25,28|26,27] text[28,29] close[29,33|31,32] end=33
```

## parses: tree

```
Document[0,33]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,25] name="style" name[1,6] content[7,17] startTag[0,7] endTag[17,25]
        childNodes: Text[7,17] value="a { b: c }"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[25,33] name="p" name[26,27] content[28,29] startTag[25,28] endTag[29,33]
        childNodes: Text[28,29] value="x"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>a { b: c }</style><p>x</p>
```

## prints {"mode":"minify"}: code

```
<style>a { b: c }</style><p>x
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"css":"a{b:'</style><b>x</b>'}"}}}: code

```
<style>a { b: c }</style><p>x
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<style>a { b: c }</style><p>x
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/embedded-stylesheet:"a { b: c }"
```
