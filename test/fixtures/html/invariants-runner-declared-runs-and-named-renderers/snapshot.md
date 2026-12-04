## tokenizes: tokens

```
attr[3,8|10,20|9,10|20,21]" open[0,22|1,2] text[22,23] close[23,27|25,26] open[27,34|28,33] text[34,44] close[44,52|46,51] comment[52,63|56,60|52,56]<!-- end=63
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,27] name="p" name[1,2] content[22,23] startTag[0,22] endTag[23,27]
        attributes: Attribute[3,21] name="style" value="color: red" name[3,8] value[10,20]
        childNodes: Text[22,23] value="x"
      childNodes[1]: Element[27,52] name="style" name[28,33] content[34,44] startTag[27,34] endTag[44,52]
        childNodes: Text[34,44] value="a { b: c }"
      childNodes[2]: Comment[52,63] value="keep"
```

## parses: errors

```
warning[0,22]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<p style="color: red">x</p><style>a { b: c }</style>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<p style=color:red>x</p><style>a{b:c}</style>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<p style="color: red">x</p><style>a { b: c }</style>
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
css/block-contents:"color: red" css/embedded-stylesheet:"a { b: c }"
```

## prints {"mode":"minify","transforms":{"comments":{"regexp":"keep"}}}: code

```
<p style="color: red">x</p><style>a { b: c }</style><!--keep-->
```

## prints {"print":"htmlMinify","renderEmbeddedSource":{"name":"answers","options":{"css":"b{c:d}"},"async":true}}: code

```
<p style=b{c:d}>x</p><style>b{c:d}</style>
```

## prints {"mode":"minify","visit":{"types":["Element"],"fields":["name"],"at":[{"type":"Element","name":"p","do":"skipChildren"}]}}: code

```
<p style="color: red">x</p><style>a { b: c }</style>
```

## prints {"mode":"minify","visit":{"types":["Element"],"fields":["name"],"at":[{"type":"Element","name":"p","do":"skipChildren"}]}}: visits

```
Element[0,0] name="html"
Element[0,0] name="head"
/Element
Element[0,0] name="body"
Element[0,27] name="p" !skipChildren
/Element
Element[27,52] name="style"
/Element
/Element
/Element
```

## prints {"print":"htmlMinify","minimizer":{"extractComments":true}}: code

```
<p style=color:red>x</p><style>a{b:c}</style>
```

## prints {"print":"htmlMinify","minimizer":{"extractComments":true}}: minimizer

```
{}
```

## parses {"options":{"fragmentContext":"td","skip":{"comments":true}}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,27] name="p" name[1,2] content[22,23] startTag[0,22] endTag[23,27]
      attributes: Attribute[3,21] name="style" value="color: red" name[3,8] value[10,20]
      childNodes: Text[22,23] value="x"
    childNodes[1]: Element[27,52] name="style" name[28,33] content[34,44] startTag[27,34] endTag[44,52]
      childNodes: Text[34,44] value="a { b: c }"
```

## parses {"entry":"tokenize","options":{"fragmentContext":"title","isForeign":true},"visit":true}: tokens

```
text[0,63] end=63
```

## parses {"entry":"tokenize","options":{"fragmentContext":"title","isForeign":true},"visit":true}: callbacks

```
vetoesContentMode(title)=false
```

## parses {"entry":"SourceProcessor","options":{"skip":{"text":true}}}: visits

```
Document[0,0] Element(html)[0,0] Element(head)[0,0] /Element Element(body)[0,0] Element(p)[0,27] /Element Element(style)[27,52] /Element Comment[52,63] /Comment /Element /Element /Document
```

## parses {"pos":27,"fields":["name","range","fieldCount:attributes","sourceOf:startTag"]}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[27,52] name="style" name[28,33] content[34,44] startTag[27,34] endTag[44,52]
        childNodes: Text[34,44] value="a { b: c }"
      childNodes[1]: Comment[52,63] value="keep"
    childNodes[1]: Element[0,0] name="body"
```

## parses {"pos":27,"fields":["name","range","fieldCount:attributes","sourceOf:startTag"]}: errors

```
warning[27,34]:expected-doctype-but-got-start-tag
```

## parses {"pos":27,"fields":["name","range","fieldCount:attributes","sourceOf:startTag"]}: fields

```
Document[0,0] name="" range=[0,0] fieldCount:attributes=0 sourceOf:startTag=null
  Element[0,0] name="html" range=[0,0] fieldCount:attributes=0 sourceOf:startTag=null
    Element[0,0] name="head" range=[0,0] fieldCount:attributes=0 sourceOf:startTag=null
      Element[27,52] name="style" range=[27,52] fieldCount:attributes=0 sourceOf:startTag="<style>"
        Text[34,44] name="" range=[34,44] fieldCount:attributes=0 sourceOf:startTag=null
      Comment[52,63] name="" range=[52,63] fieldCount:attributes=0 sourceOf:startTag=null
    Element[0,0] name="body" range=[0,0] fieldCount:attributes=0 sourceOf:startTag=null
```

## parses {"entry":"SourceProcessor","visit":{"types":["Element"],"fields":["name","index","parent"],"exit":false,"at":[{"type":"Element","name":"style","do":"stop"}]}}: visits

```
Element[0,0] name="html" index=0 parent="Document"
Element[0,0] name="head" index=0 parent="Element"
Element[0,0] name="body" index=1 parent="Element"
Element[0,27] name="p" index=0 parent="Element"
Element[27,52] name="style" index=1 parent="Element" !stop
```
