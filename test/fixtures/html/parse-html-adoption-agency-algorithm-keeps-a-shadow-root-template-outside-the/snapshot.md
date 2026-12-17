## tokenizes: tokens

```
attr[3,7|8,10] open[0,11|1,2] open[11,16|12,15] open[16,31|17,30] attr[41,55|56,60] open[31,61|32,40] close[61,72|63,71] close[72,88|74,87] close[88,94|90,93] close[94,98|96,97] end=98
```

## parses: tree

```
Document[0,98]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,98] name="a" name[1,2] content[11,94] startTag[0,11] endTag[94,98]
        attributes: Attribute[3,10] name="href" value="#x" name[3,7] value[8,10]
        childNodes: Element[11,94] name="svg" svg name[12,15] content[16,88] startTag[11,16] endTag[88,94]
          childNodes: Element[16,88] name="foreignObject" svg name[17,30] content[31,88] startTag[16,31]
            childNodes: Element[31,72] name="template" name[32,40] content[61,61] startTag[31,61] endTag[61,72]
              content: DocumentFragment[0,0]
              attributes: Attribute[41,60] name="shadowrootmode" value="open" name[41,55] value[56,60]
```

## parses: errors

```
warning[0,11]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<a href="#x"
  ><svg
    ><foreignObject
      ><template shadowrootmode="open"></template></foreignObject
    ></svg
  ></a
>
```

## prints {"mode":"minify"}: code

```
<a href=#x><svg><foreignObject><template shadowrootmode=open></template></foreignObject></svg></a>
```

## prints {"mode":"copy"}: code

```
<a href=#x><svg><foreignObject><template shadowrootmode=open></template></foreignObject></svg></a>
```
