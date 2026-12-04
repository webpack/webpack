## tokenizes: tokens

```
open[0,3|1,2] open[3,11|4,10] open[11,19|12,18] open[19,22|20,21] text[22,23] close[23,27|25,26] close[27,36|29,35] close[36,45|38,44] close[45,49|47,48] end=49
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,49] name="a" name[1,2] content[3,45] startTag[0,3] endTag[45,49]
        childNodes: Element[3,45] name="applet" name[4,10] content[11,36] startTag[3,11] endTag[36,45]
          childNodes: Element[11,36] name="object" name[12,18] content[19,27] startTag[11,19] endTag[27,36]
            childNodes: Element[19,27] name="a" name[20,21] content[22,23] startTag[19,22] endTag[23,27]
              childNodes: Text[22,23] value="x"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<a><applet><object><a>x</a></object></applet></a>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,49] name="a" name[1,2] content[3,45] startTag[0,3] endTag[45,49]
        childNodes: Element[3,45] name="applet" name[4,10] content[11,36] startTag[3,11] endTag[36,45]
          childNodes: Element[11,36] name="object" name[12,18] content[19,27] startTag[11,19] endTag[27,36]
            childNodes: Element[19,27] name="a" name[20,21] content[22,23] startTag[19,22] endTag[23,27]
              childNodes: Text[22,23] value="x"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```
