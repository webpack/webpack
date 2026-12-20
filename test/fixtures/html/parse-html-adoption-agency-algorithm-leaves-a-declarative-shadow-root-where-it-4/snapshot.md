## tokenizes: tokens

```
attr[3,7|8,10] open[0,11|1,2] open[11,16|12,15] attr[26,40|41,45] open[16,46|17,25] close[46,57|48,56] attr[67,81|82,86] open[57,87|58,66] close[87,98|89,97] close[98,102|100,101] end=102
```

## parses: tree

```
Document[0,102]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,11] name="a" name[1,2] content[11,11] startTag[0,11]
        attributes: Attribute[3,10] name="href" value="#x" name[3,7] value[8,10]
      childNodes[1]: Element[11,102] name="div" name[12,15] content[16,102] startTag[11,16]
        childNodes[0]: Element[16,57] name="template" name[17,25] content[46,46] startTag[16,46] endTag[46,57]
          content: DocumentFragment[0,0]
          attributes: Attribute[26,45] name="shadowrootmode" value="open" name[26,40] value[41,45]
        childNodes[1]: Element[0,102] name="a"
          attributes: Attribute[-1,-1] name="href" value="#x"
          childNodes: Element[57,98] name="template" name[58,66] content[87,87] startTag[57,87] endTag[87,98]
            content: DocumentFragment[0,0]
            attributes: Attribute[67,86] name="shadowrootmode" value="open" name[67,81] value[82,86]
```

## parses: errors

```
warning[0,11]:expected-doctype-but-got-start-tag warning[98,102]:adoption-agency-1.3 warning[102,102]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<a href="#x"></a><div
  ><template shadowrootmode="open"></template
  ><a href="#x"><template shadowrootmode="open"></template></a></div
>
```

## prints {"mode":"minify"}: code

```
<a href=#x></a><div><template shadowrootmode=open></template><a href=#x><template shadowrootmode=open></template></a></div>
```

## prints {"mode":"copy"}: code

```
<a href=#x><div><template shadowrootmode=open></template><template shadowrootmode=open></template></a>
```
