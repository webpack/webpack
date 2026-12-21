## tokenizes: tokens

```
open[0,7|1,6] text[7,13] close[13,21|15,20] attr[24,29|31,34|30,31|34,35]" open[21,36|22,23] close[36,40|38,39] attr[46,49|50,60] attr[61,65|67,87|66,67|87,88]" open[40,89|41,45] end=89
```

## parses: tree

```
Document[0,89]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,21] name="style" name[1,6] content[7,13] startTag[0,7] endTag[13,21]
        childNodes: Text[7,13] value="a{b:c}"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[21,40] name="p" name[22,23] content[36,36] startTag[21,36] endTag[36,40]
        attributes: Attribute[24,35] name="style" value="b:c" name[24,29] value[31,34]
      childNodes[1]: Element[40,89] name="link" selfClosing name[41,45] content[89,89] startTag[40,89]
        attributes[0]: Attribute[46,60] name="rel" value="stylesheet" name[46,49] value[50,60]
        attributes[1]: Attribute[61,88] name="href" value="data:text/css,a{b:c}" name[61,65] value[67,87]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>a{b:c}</style><p style="b:c"></p><link
  rel="stylesheet"
  href="data:text/css,a{b:c}"
/>
```

## prints {"mode":"minify"}: code

```
<style>a{b:c}</style><p style=b:c></p><link rel=stylesheet href=data:text/css,a{b:c}>
```

## prints {"mode":"copy"}: code

```
<style>a{b:c}</style><p style="b:c"></p><link rel=stylesheet href="data:text/css,a{b:c}">
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<style>a{b:c}</style><p style=b:c></p><link rel=stylesheet href=data:text/css,a{b:c}>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/embedded-stylesheet:"a{b:c}" css/block-contents:"b:c" css:"a{b:c}"
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: code

```
<style>a{b:c}</style><p style=b:c></p><link rel=stylesheet href=data:text/css,a{b:c}>
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/embedded-stylesheet:"a{b:c}" css/block-contents:"b:c" css:"a{b:c}"
```
