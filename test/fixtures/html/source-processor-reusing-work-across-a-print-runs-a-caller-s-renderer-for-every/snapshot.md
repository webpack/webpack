## tokenizes: tokens

```
attr[3,8|10,20|9,10|20,21]" open[0,22|1,2] attr[25,30|32,42|31,32|42,43]" open[22,44|23,24] end=44
```

## parses: tree

```
Document[0,44]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,44] name="p" name[1,2] content[22,44] startTag[0,22]
        attributes: Attribute[3,21] name="style" value="color: red" name[3,8] value[10,20]
        childNodes: Element[22,44] name="b" name[23,24] content[44,44] startTag[22,44]
          attributes: Attribute[25,43] name="style" value="color: red" name[25,30] value[32,42]
```

## parses: errors

```
warning[0,22]:expected-doctype-but-got-start-tag warning[44,44]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<p style="color: red"><b style="color: red"></b></p>
```

## prints {"mode":"minify"}: code

```
<p style="color: red"><b style="color: red"></b>
```

## prints {"mode":"minify","renderEmbeddedSource":{"fixture":"numberCalls"},"check":{"fixture":"callsMade"}}: code

```
<p style=--call:1><b style=--call:2></b>
```

## prints {"mode":"minify","renderEmbeddedSource":{"fixture":"numberCalls"},"check":{"fixture":"callsMade"}}: check

```
{"asserted":[2,"<p style=--call:1><b style=--call:2></b>"]}
```

## prints {"mode":"copy"}: code

```
<p style="color: red"><b style="color: red">
```

## prints {"mode":"minify","removeEmptyAttributes":true,"renderEmbeddedSource":{"fixture":"numberCalls"},"check":{"fixture":"callsMade"}}: code

```
<p style=--call:1><b style=--call:2></b>
```

## prints {"mode":"minify","removeEmptyAttributes":true,"renderEmbeddedSource":{"fixture":"numberCalls"},"check":{"fixture":"callsMade"}}: check

```
{"asserted":[2,"<p style=--call:1><b style=--call:2></b>"]}
```
