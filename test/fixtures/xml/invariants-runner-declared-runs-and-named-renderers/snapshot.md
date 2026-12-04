## tokenizes: tokens

```
open[0,5|1,4] open[5,12|6,11] text[12,22] close[22,30|24,29] comment[30,41|34,38|30,34]<!-- close[41,47|43,46] end=47
```

## parses: tree

```
Document[0,47]
  childNodes: Element[0,47] name="svg" name[1,4] content[5,41] startTag[0,5] endTag[41,47]
    childNodes[0]: Element[5,30] name="style" name[6,11] content[12,22] startTag[5,12] endTag[22,30]
      childNodes: Text[12,22] value="a { b: c }"
    childNodes[1]: Comment[30,41] value="keep"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg><style>a { b: c }</style></svg>
```

## prints {"xml":true,"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<svg><style>a { b: c }</style></svg>
```

## prints {"xml":true,"mode":"minify","transforms":{"comments":{"regexp":"keep"}}}: code

```
<svg><style>a { b: c }</style><!--keep--></svg>
```

## prints {"xml":true,"mode":"minify","print":"processAsync","renderEmbeddedSource":{"name":"offers","async":true}}: code

```
<svg><style>a { b: c }</style></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"}}: code

```
<svg><style>a { b: c }</style></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"}}: minimizer

```
{}
```

## parses {"options":{"skip":{"comments":true}}}: tree

```
Document[0,47]
  childNodes: Element[0,47] name="svg" name[1,4] content[5,41] startTag[0,5] endTag[41,47]
    childNodes: Element[5,30] name="style" name[6,11] content[12,22] startTag[5,12] endTag[22,30]
      childNodes: Text[12,22] value="a { b: c }"
```

## parses {"entry":"tokenizeXml"}: tokens

```
open[0,5|1,4] open[5,12|6,11] text[12,22] close[22,30|24,29] comment[30,41|34,38|30,34]<!-- close[41,47|43,46] end=47
```

## parses {"entry":"SourceProcessor","options":{"skip":{"comments":true}}}: visits

```
Document[0,0] Element(svg)[0,47] Element(style)[5,30] Text[12,22] /Text /Element /Element /Document
```

## parses {"entry":"tokenizeXml","pos":5}: tokens

```
open[5,12|6,11] text[12,22] close[22,30|24,29] comment[30,41|34,38|30,34]<!-- close[41,47|43,46] end=47
```

## parses {"fields":["name","childCount"]}: tree

```
Document[0,47]
  childNodes: Element[0,47] name="svg" name[1,4] content[5,41] startTag[0,5] endTag[41,47]
    childNodes[0]: Element[5,30] name="style" name[6,11] content[12,22] startTag[5,12] endTag[22,30]
      childNodes: Text[12,22] value="a { b: c }"
    childNodes[1]: Comment[30,41] value="keep"
```

## parses {"fields":["name","childCount"]}: fields

```
Document[0,47] name="" childCount=1
  Element[0,47] name="svg" childCount=2
    Element[5,30] name="style" childCount=1
      Text[12,22] name="" childCount=0
    Comment[30,41] name="" childCount=0
```

## parses {"entry":"SourceProcessor","visit":{"fields":["name"],"at":[{"type":"Element","name":"style","do":"skipChildren"}]}}: visits

```
Document[0,0] name=""
Element[0,47] name="svg"
Element[5,30] name="style" !skipChildren
/Element
Comment[30,41] name=""
/Comment
/Element
/Document
```
