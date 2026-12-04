## tokenizes: tokens

```
open[0,3|1,2] open[3,11|4,10] open[11,19|12,18] open[19,22|20,21] text[22,23] end=23
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,23] name="a" name[1,2] content[3,23] startTag[0,3]
        childNodes: Element[3,23] name="applet" name[4,10] content[11,23] startTag[3,11]
          childNodes: Element[11,23] name="object" name[12,18] content[19,23] startTag[11,19]
            childNodes: Element[19,23] name="a" name[20,21] content[22,23] startTag[19,22]
              childNodes: Text[22,23] value="x"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[23,23]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<a><applet><object><a>x</a></object></applet></a>
```

## prints {"mode":"beautify"}: code

```
<a><applet><object><a>x</a></object></applet></a>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,23] name="a" name[1,2] content[3,23] startTag[0,3]
        childNodes: Element[3,23] name="applet" name[4,10] content[11,23] startTag[3,11]
          childNodes: Element[11,23] name="object" name[12,18] content[19,23] startTag[11,19]
            childNodes: Element[19,23] name="a" name[20,21] content[22,23] startTag[19,22]
              childNodes: Text[22,23] value="x"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[23,23]:expected-closing-tag-but-got-eof
```
