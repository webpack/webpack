## tokenizes: tokens

```
open[0,5|1,4] warning[5,14]:cdata-in-html-content comment[5,27|7,26|5,7]<! open[27,34|28,32|32,33]/ close[34,40|36,39] end=40
```

## parses: tree

```
Document[0,40]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,40] name="svg" svg name[1,4] content[5,34] startTag[0,5] endTag[34,40]
        childNodes[0]: Text[5,27] value="cdata text"
        childNodes[1]: Element[27,34] name="rect" svg selfClosing name[28,32] content[34,34] startTag[27,34]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg>cdata text<rect /></svg>
```

## prints {"mode":"minify"}: code

```
<svg>cdata text<rect/></svg>
```

## prints {"mode":"copy"}: code

```
<svg><![CDATA[cdata text]]><rect/></svg>
```

## parses {"options":{"skip":{"text":true}}}: tree

```
Document[0,40]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,40] name="svg" svg name[1,4] content[5,34] startTag[0,5] endTag[34,40]
        childNodes: Element[27,34] name="rect" svg selfClosing name[28,32] content[34,34] startTag[27,34]
```

## parses {"options":{"skip":{"text":true,"comments":true}}}: tree

```
Document[0,40]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,40] name="svg" svg name[1,4] content[5,34] startTag[0,5] endTag[34,40]
        childNodes: Element[27,34] name="rect" svg selfClosing name[28,32] content[34,34] startTag[27,34]
```

## parses {"options":{"skip":{"text":true,"doctype":true}}}: tree

```
Document[0,40]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,40] name="svg" svg name[1,4] content[5,34] startTag[0,5] endTag[34,40]
        childNodes: Element[27,34] name="rect" svg selfClosing name[28,32] content[34,34] startTag[27,34]
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}}}: tree

```
Document[0,40]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,40] name="svg" svg name[1,4] content[5,34] startTag[0,5] endTag[34,40]
        childNodes: Element[27,34] name="rect" svg selfClosing name[28,32] content[34,34] startTag[27,34]
```
