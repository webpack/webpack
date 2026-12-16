## tokenizes: tokens

```
attr[3,7|8,10] open[0,11|1,2] open[11,16|12,15] attr[26,40|41,46] open[16,47|17,25] open[47,53|48,52] close[53,60|55,59] close[60,71|62,70] close[71,75|73,74] end=75
```

## parses: tree

```
Document[0,75]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,11] name="a" name[1,2] content[11,11] startTag[0,11]
        attributes: Attribute[3,10] name="href" value="#x" name[3,7] value[8,10]
      childNodes[1]: Element[11,75] name="div" name[12,15] content[16,75] startTag[11,16]
        childNodes: Element[0,75] name="a"
          attributes: Attribute[-1,-1] name="href" value="#x"
          childNodes: Element[16,71] name="template" name[17,25] content[47,60] startTag[16,47] endTag[60,71]
            content: DocumentFragment[0,0]
              childNodes: Element[47,60] name="slot" name[48,52] content[53,53] startTag[47,53] endTag[53,60]
            attributes: Attribute[26,46] name="shadowrootmode" value="bogus" name[26,40] value[41,46]
```

## parses: errors

```
warning[0,11]:expected-doctype-but-got-start-tag warning[71,75]:adoption-agency-1.3 warning[75,75]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<a href="#x"></a><div
  ><a href="#x"
    ><template shadowrootmode="bogus"><slot></slot></template></a
  ></div
>
```

## prints {"mode":"minify"}: code

```
<a href=#x></a><div><a href=#x><template shadowrootmode=bogus><slot></slot></template></a></div>
```

## prints {"mode":"copy"}: code

```
<a href=#x><div><template shadowrootmode=bogus><slot></slot></template></a>
```
