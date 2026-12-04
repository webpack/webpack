## tokenizes: tokens

```
open[0,3|1,2] close[3,7|5,6] open[7,12|8,11] attr[22,36|37,41] open[12,42|13,21] text[42,43] close[43,54|45,53] open[54,57|55,56] text[57,58] close[58,62|60,61] text[62,63] close[63,69|65,68] end=69
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,7] name="b" name[1,2] content[3,3] startTag[0,3] endTag[3,7]
      childNodes[1]: Element[7,69] name="div" name[8,11] content[12,63] startTag[7,12] endTag[63,69]
        childNodes[0]: Element[12,54] name="template" name[13,21] content[42,43] startTag[12,42] endTag[43,54]
          content: DocumentFragment[0,0]
            childNodes: Text[42,43] value="s"
          attributes: Attribute[22,41] name="shadowrootmode" value="open" name[22,36] value[37,41]
        childNodes[1]: Element[54,62] name="b" name[55,56] content[57,58] startTag[54,57] endTag[58,62]
          childNodes: Text[57,58] value="x"
        childNodes[2]: Text[62,63] value="y"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<b></b><div><template shadowrootmode=open>s</template><b>x</b>y</div>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,7] name="b" name[1,2] content[3,3] startTag[0,3] endTag[3,7]
      childNodes[1]: Element[7,69] name="div" name[8,11] content[12,63] startTag[7,12] endTag[63,69]
        childNodes[0]: Element[12,54] name="template" name[13,21] content[42,43] startTag[12,42] endTag[43,54]
          content: DocumentFragment[0,0]
            childNodes: Text[42,43] value="s"
          attributes: Attribute[22,41] name="shadowrootmode" value="open" name[22,36] value[37,41]
        childNodes[1]: Element[54,62] name="b" name[55,56] content[57,58] startTag[54,57] endTag[58,62]
          childNodes: Text[57,58] value="x"
        childNodes[2]: Text[62,63] value="y"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```
