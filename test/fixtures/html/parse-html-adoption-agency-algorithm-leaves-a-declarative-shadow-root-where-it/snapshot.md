## tokenizes: tokens

```
attr[3,7|8,10] open[0,11|1,2] open[11,16|12,15] attr[26,40|41,45] open[16,46|17,25] open[46,52|47,51] close[52,59|54,58] close[59,70|61,69] close[70,74|72,73] end=74
```

## parses: tree

```
Document[0,74]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,11] name="a" name[1,2] content[11,11] startTag[0,11]
        attributes: Attribute[3,10] name="href" value="#x" name[3,7] value[8,10]
      childNodes[1]: Element[11,74] name="div" name[12,15] content[16,74] startTag[11,16]
        childNodes[0]: Element[16,70] name="template" name[17,25] content[46,59] startTag[16,46] endTag[59,70]
          content: DocumentFragment[0,0]
            childNodes: Element[46,59] name="slot" name[47,51] content[52,52] startTag[46,52] endTag[52,59]
          attributes: Attribute[26,45] name="shadowrootmode" value="open" name[26,40] value[41,45]
        childNodes[1]: Element[0,74] name="a"
          attributes: Attribute[-1,-1] name="href" value="#x"
```

## parses: errors

```
warning[0,11]:expected-doctype-but-got-start-tag warning[70,74]:adoption-agency-1.3 warning[74,74]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<a href="#x"></a><div
  ><template shadowrootmode="open"><slot></slot></template
  ><a href="#x"></a></div
>
```

## prints {"mode":"minify"}: code

```
<a href=#x></a><div><template shadowrootmode=open><slot></slot></template><a href=#x></a></div>
```

## prints {"mode":"copy"}: code

```
<a href=#x><div><template shadowrootmode=open><slot></slot></template></a>
```
