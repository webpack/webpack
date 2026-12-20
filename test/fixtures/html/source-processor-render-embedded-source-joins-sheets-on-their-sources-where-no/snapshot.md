## tokenizes: tokens

```
open[0,7|1,6] text[7,13] close[13,21|15,20] open[21,28|22,27] text[28,34] close[34,42|36,41] end=42
```

## parses: tree

```
Document[0,42]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,21] name="style" name[1,6] content[7,13] startTag[0,7] endTag[13,21]
        childNodes: Text[7,13] value="a{b:c}"
      childNodes[1]: Element[21,42] name="style" name[22,27] content[28,34] startTag[21,28] endTag[34,42]
        childNodes: Text[28,34] value="d{e:f}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>a{b:c}</style><style>d{e:f}</style>
```

## prints {"mode":"minify","mergeStyles":true,"renderEmbeddedSource":"as-written"}: code

```
<style>a{b:c}d{e:f}</style>
```

## prints {"mode":"minify","mergeStyles":true,"renderEmbeddedSource":"offers"}: code

```
<style>a{b:c}d{e:f}</style>
```

## prints {"mode":"minify","mergeStyles":true,"renderEmbeddedSource":"offers"}: offers

```
css/embedded-stylesheet:"a{b:c}d{e:f}"
```

## prints {"print":"processAsync","mode":"minify","mergeStyles":true,"renderEmbeddedSource":{"name":"as-written","async":true}}: code

```
<style>a{b:c}d{e:f}</style>
```

## prints {"print":"processAsync","mode":"minify","mergeStyles":true,"renderEmbeddedSource":"offers"}: code

```
<style>a{b:c}d{e:f}</style>
```

## prints {"print":"processAsync","mode":"minify","mergeStyles":true,"renderEmbeddedSource":"offers"}: offers

```
css/embedded-stylesheet:"a{b:c}d{e:f}"
```
