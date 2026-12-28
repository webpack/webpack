## tokenizes: tokens

```
attr[5,10|12,13|11,12|13,14]" open[0,15|1,4] open[15,22|16,21] text[22,25] close[25,33|27,32] warning[34,35]:invalid-first-character-of-tag-name warning[35,36]:invalid-first-character-of-tag-name text[33,35] open[35,38|36,37] open[38,41|39,40] open[41,51|42,50] end=51
```

## parses: tree

```
Document[0,51]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,51] name="div" name[1,4] content[15,51] startTag[0,15]
        attributes: Attribute[5,14] name="class" value="x" name[5,10] value[12,13]
        childNodes[0]: Element[15,33] name="style" name[16,21] content[22,25] startTag[15,22] endTag[25,33]
          childNodes: Text[22,25] value="<p>"
        childNodes[1]: Text[33,35] value="<<"
        childNodes[2]: Element[35,38] name="p" name[36,37] content[38,38] startTag[35,38]
        childNodes[3]: Element[38,51] name="p" name[39,40] content[41,51] startTag[38,41]
          childNodes: Element[41,51] name="template" name[42,50] content[51,51] startTag[41,51]
            content: DocumentFragment[0,0]
```

## parses: errors

```
warning[0,15]:expected-doctype-but-got-start-tag warning[34,35]:invalid-first-character-of-tag-name warning[35,36]:invalid-first-character-of-tag-name warning[51,51]:eof-in-template warning[51,51]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div class="x"
  ><style><p></style>&lt;&lt;<p></p
  ><p><template></template></p></div
>
```

## prints {"mode":"minify"}: code

```
<div class=x><style><p></style><<<p><p><template></template></div>
```

## prints {"mode":"copy"}: code

```
<div class="x"><style><p></style><<<p><p><template>
```
