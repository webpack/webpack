## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,58] close[58,66|60,65] attr[72,77|79,89|78,79|89,90]" open[66,92|67,71|90,91]/ close[92,98|94,97] end=98
```

## parses: tree

```
Document[0,98]
  childNodes: Element[0,98] name="svg" name[1,4] content[40,92] startTag[0,40] endTag[92,98]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,66] name="style" name[41,46] content[47,58] startTag[40,47] endTag[58,66]
      childNodes: Text[47,58] value="a { b : c }"
    childNodes[1]: Element[66,92] name="rect" selfClosing name[67,71] content[92,92] startTag[66,92]
      attributes: Attribute[72,90] name="style" value="fill : red" name[72,77] value[79,89]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>a { b : c }</style><rect style="fill : red"/></svg>
```

## prints {"xml":true,"mode":"minify","renderEmbeddedSource":"decline"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>a { b : c }</style><rect style="fill : red"/></svg>
```

## prints {"xml":true,"mode":"minify","print":"processAsync","renderEmbeddedSource":{"name":"decline","async":true}}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>a { b : c }</style><rect style="fill : red"/></svg>
```

## prints {"xml":true,"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>a { b : c }</style><rect style="fill : red"/></svg>
```

## prints {"xml":true,"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/embedded-stylesheet:"a { b : c }" css/block-contents:"fill : red"
```
