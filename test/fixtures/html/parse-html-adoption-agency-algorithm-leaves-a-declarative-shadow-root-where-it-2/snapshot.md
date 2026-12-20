## tokenizes: tokens

```
attr[3,7|8,10] open[0,11|1,2] open[11,15|12,14] attr[25,39|40,44] open[15,45|16,24] open[45,51|46,50] close[51,58|53,57] close[58,69|60,68] close[69,73|71,72] end=73
```

## parses: tree

```
Document[0,73]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,11] name="a" name[1,2] content[11,11] startTag[0,11]
        attributes: Attribute[3,10] name="href" value="#x" name[3,7] value[8,10]
      childNodes[1]: Element[11,73] name="li" name[12,14] content[15,73] startTag[11,15]
        childNodes: Element[0,73] name="a"
          attributes: Attribute[-1,-1] name="href" value="#x"
          childNodes: Element[15,69] name="template" name[16,24] content[45,58] startTag[15,45] endTag[58,69]
            content: DocumentFragment[0,0]
              childNodes: Element[45,58] name="slot" name[46,50] content[51,51] startTag[45,51] endTag[51,58]
            attributes: Attribute[25,44] name="shadowrootmode" value="open" name[25,39] value[40,44]
```

## parses: errors

```
warning[0,11]:expected-doctype-but-got-start-tag warning[69,73]:adoption-agency-1.3
```

## prints {"mode":"beautify"}: code

```
<a href="#x"></a><li
  ><a href="#x"><template shadowrootmode="open"><slot></slot></template></a></li
>
```

## prints {"mode":"minify"}: code

```
<a href=#x></a><li><a href=#x><template shadowrootmode=open><slot></slot></template></a>
```

## prints {"mode":"copy"}: code

```
<a href=#x><li><template shadowrootmode=open><slot></slot></template></a>
```
