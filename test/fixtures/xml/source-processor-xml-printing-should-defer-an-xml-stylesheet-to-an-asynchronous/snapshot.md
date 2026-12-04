## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,58] close[58,66|60,65] attr[72,77|79,88|78,79|88,89]" open[66,91|67,71|89,90]/ open[91,98|92,97] text[98,99] close[99,107|101,106] close[107,113|109,112] end=113
```

## parses: tree

```
Document[0,113]
  childNodes: Element[0,113] name="svg" name[1,4] content[40,107] startTag[0,40] endTag[107,113]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,66] name="style" name[41,46] content[47,58] startTag[40,47] endTag[58,66]
      childNodes: Text[47,58] value="a { b : c }"
    childNodes[1]: Element[66,91] name="rect" selfClosing name[67,71] content[91,91] startTag[66,91]
      attributes: Attribute[72,89] name="style" value="fill: red" name[72,77] value[79,88]
    childNodes[2]: Element[91,107] name="style" name[92,97] content[98,99] startTag[91,98] endTag[99,107]
      childNodes: Text[98,99] value=" "
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>a { b : c }</style><rect style="fill: red"/><style> </style></svg>
```

## prints {"xml":true,"mode":"minify","print":"processAsync","renderEmbeddedSource":{"name":"answers","options":{"css":"a<b{}","css/block-contents":"fill:\"a<b\""},"async":true}}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style><![CDATA[a<b{}]]></style><rect style='fill:"a&lt;b"'/><style> </style></svg>
```

## prints {"xml":true,"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>a { b : c }</style><rect style="fill: red"/><style> </style></svg>
```

## prints {"xml":true,"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/embedded-stylesheet:"a { b : c }" css/block-contents:"fill: red"
```
