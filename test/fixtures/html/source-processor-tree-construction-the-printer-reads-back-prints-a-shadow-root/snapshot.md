## tokenizes: tokens

```
open[0,6|1,5] open[6,10|7,9] attr[20,34|35,39] open[10,40|11,19] close[40,51|42,50] close[51,56|53,55] close[56,63|58,62] end=63
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,63] name="math" mathml name[1,5] content[6,56] startTag[0,6] endTag[56,63]
        childNodes: Element[6,56] name="mi" mathml name[7,9] content[10,51] startTag[6,10] endTag[51,56]
          childNodes: Element[10,51] name="template" name[11,19] content[40,40] startTag[10,40] endTag[40,51]
            content: DocumentFragment[0,0]
            attributes: Attribute[20,39] name="shadowrootmode" value="open" name[20,34] value[35,39]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<math><mi><template shadowrootmode=open></template></mi></math>
```

## prints {"mode":"beautify"}: code

```
<math><mi><template shadowrootmode=open></template></mi></math>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,63] name="math" mathml name[1,5] content[6,56] startTag[0,6] endTag[56,63]
        childNodes: Element[6,56] name="mi" mathml name[7,9] content[10,51] startTag[6,10] endTag[51,56]
          childNodes: Element[10,51] name="template" name[11,19] content[40,40] startTag[10,40] endTag[40,51]
            content: DocumentFragment[0,0]
            attributes: Attribute[20,39] name="shadowrootmode" value="open" name[20,34] value[35,39]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```
