## tokenizes: tokens

```
open[0,5|1,4] warning[5,14]:cdata-in-html-content comment[5,14|7,14|5,7]<! end=14
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,14] name="svg" svg name[1,4] content[5,14] startTag[0,5]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag error[14,14]:eof-in-cdata warning[14,14]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<svg></svg>
```

## prints {"mode":"beautify"}: code

```
<svg></svg>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,14] name="svg" svg name[1,4] content[5,14] startTag[0,5]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,5]:expected-doctype-but-got-start-tag error[14,14]:eof-in-cdata warning[14,14]:expected-closing-tag-but-got-eof
```
