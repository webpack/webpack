## tokenizes: tokens

```
open[0,5|1,4] open[5,12|6,11] text[12,23] close[23,31|25,30] close[31,37|33,36] open[37,44|38,43] text[44,55] close[55,63|57,62] end=63
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,37] name="svg" svg name[1,4] content[5,31] startTag[0,5] endTag[31,37]
        childNodes: Element[5,31] name="style" svg name[6,11] content[12,23] startTag[5,12] endTag[23,31]
          childNodes: Text[12,23] value="a { b : c }"
      childNodes[1]: Element[37,63] name="style" name[38,43] content[44,55] startTag[37,44] endTag[55,63]
        childNodes: Text[44,55] value="d { e : f }"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<svg><style>a { b : c }</style></svg><style>d { e : f }</style>
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"css":"a<b{}"},"async":true}}: code

```
<svg><style>a&lt;b{}</style></svg><style>a<b{}</style>
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: code

```
<svg><style>a { b : c }</style></svg><style>d { e : f }</style>
```

## prints {"print":"processAsync","mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/embedded-stylesheet:"a { b : c }" svg/foreign-element:"<svg><style>\u00000:0\u0000</style></svg>" css/embedded-stylesheet:"d { e : f }"
```
