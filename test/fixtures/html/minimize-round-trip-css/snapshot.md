## tokenizes: tokens

```
open[0,7|1,6] text[7,76] close[76,84|78,83] attr[89,94|96,118|95,96|118,119]" open[84,120|85,88] text[120,121] close[121,127|123,126] end=127
```

## parses: tree

```
Document[0,127]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,84] name="style" name[1,6] content[7,76] startTag[0,7] endTag[76,84]
        childNodes: Text[7,76] value="a { color : red } @media (min-width : 1px) { b { margin : 0 0 0 0 } }"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[84,127] name="div" name[85,88] content[120,121] startTag[84,120] endTag[121,127]
        attributes: Attribute[89,119] name="style" value="color: red;  margin: 0" name[89,94] value[96,118]
        childNodes: Text[120,121] value="x"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style
  >a { color : red } @media (min-width : 1px) { b { margin : 0 0 0 0 } }</style
><div style="color: red;  margin: 0">x</div>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<style>a{color:red}@media (width>=1px){b{margin:0}}</style><div style=color:red;margin:0>x</div>
```

## prints {"mode":"minify"}: code

```
<style>a { color : red } @media (min-width : 1px) { b { margin : 0 0 0 0 } }</style><div style="color: red;  margin: 0">x</div>
```

## prints {"mode":"copy"}: code

```
<style>a { color : red } @media (min-width : 1px) { b { margin : 0 0 0 0 } }</style><div style="color: red;  margin: 0">x</div>
```
