## tokenizes: tokens

```
open[0,3|1,2] open[3,8|4,7] attr[18,32|33,37] open[8,38|9,17] text[38,39] close[39,50|41,49] text[50,51] close[51,55|53,54] text[55,56] end=56
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,3] name="b" name[1,2] content[3,3] startTag[0,3]
      childNodes[1]: Element[3,56] name="div" name[4,7] content[8,56] startTag[3,8]
        childNodes[0]: Element[8,50] name="template" name[9,17] content[38,39] startTag[8,38] endTag[39,50]
          content: DocumentFragment[0,0]
            childNodes: Text[38,39] value="s"
          attributes: Attribute[18,37] name="shadowrootmode" value="open" name[18,32] value[33,37]
        childNodes[1]: Element[0,55] name="b"
          childNodes: Text[50,51] value="x"
        childNodes[2]: Text[55,56] value="y"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[51,55]:adoption-agency-1.3 warning[56,56]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<b></b><div><template shadowrootmode=open>s</template><b>x</b>y</div>
```

## prints {"mode":"beautify"}: code

```
<b></b><div><template shadowrootmode=open>s</template><b>x</b>y</div>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,3] name="b" name[1,2] content[3,3] startTag[0,3]
      childNodes[1]: Element[3,56] name="div" name[4,7] content[8,56] startTag[3,8]
        childNodes[0]: Element[8,50] name="template" name[9,17] content[38,39] startTag[8,38] endTag[39,50]
          content: DocumentFragment[0,0]
            childNodes: Text[38,39] value="s"
          attributes: Attribute[18,37] name="shadowrootmode" value="open" name[18,32] value[33,37]
        childNodes[1]: Element[0,55] name="b"
          childNodes: Text[50,51] value="x"
        childNodes[2]: Text[55,56] value="y"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[51,55]:adoption-agency-1.3 warning[56,56]:expected-closing-tag-but-got-eof
```
