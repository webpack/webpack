## tokenizes: tokens

```
open[0,6|1,5] attr[16,30|31,35] open[6,36|7,15] text[36,37] close[37,48|39,47] close[48,55|50,54] open[55,62|56,61] attr[72,86|87,93] open[62,94|63,71] text[94,95] close[95,106|97,105] close[106,114|108,113] open[114,125|115,124] attr[135,149|150,154] open[125,155|126,134] text[155,156] close[156,167|158,166] close[167,179|169,178] end=179
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,55] name="span" name[1,5] content[6,48] startTag[0,6] endTag[48,55]
        childNodes: Element[6,48] name="template" name[7,15] content[36,37] startTag[6,36] endTag[37,48]
          content: DocumentFragment[0,0]
            childNodes: Text[36,37] value="a"
          attributes: Attribute[16,35] name="shadowrootmode" value="open" name[16,30] value[31,35]
      childNodes[1]: Element[55,114] name="my-el" name[56,61] content[62,106] startTag[55,62] endTag[106,114]
        childNodes: Element[62,106] name="template" name[63,71] content[94,95] startTag[62,94] endTag[95,106]
          content: DocumentFragment[0,0]
            childNodes: Text[94,95] value="b"
          attributes: Attribute[72,93] name="shadowrootmode" value="closed" name[72,86] value[87,93]
      childNodes[2]: Element[114,179] name="font-face" name[115,124] content[125,167] startTag[114,125] endTag[167,179]
        childNodes: Element[125,167] name="template" name[126,134] content[155,156] startTag[125,155] endTag[156,167]
          content: DocumentFragment[0,0]
            childNodes: Text[155,156] value="c"
          attributes: Attribute[135,154] name="shadowrootmode" value="open" name[135,149] value[150,154]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<span><template shadowrootmode=open>a</template></span><my-el><template shadowrootmode=closed>b</template></my-el><font-face><template shadowrootmode=open>c</template></font-face>
```

## prints {"mode":"beautify"}: code

```
<span><template shadowrootmode=open>a</template></span><my-el><template shadowrootmode=closed>b</template></my-el><font-face><template shadowrootmode=open>c</template></font-face>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,55] name="span" name[1,5] content[6,48] startTag[0,6] endTag[48,55]
        childNodes: Element[6,48] name="template" name[7,15] content[36,37] startTag[6,36] endTag[37,48]
          content: DocumentFragment[0,0]
            childNodes: Text[36,37] value="a"
          attributes: Attribute[16,35] name="shadowrootmode" value="open" name[16,30] value[31,35]
      childNodes[1]: Element[55,114] name="my-el" name[56,61] content[62,106] startTag[55,62] endTag[106,114]
        childNodes: Element[62,106] name="template" name[63,71] content[94,95] startTag[62,94] endTag[95,106]
          content: DocumentFragment[0,0]
            childNodes: Text[94,95] value="b"
          attributes: Attribute[72,93] name="shadowrootmode" value="closed" name[72,86] value[87,93]
      childNodes[2]: Element[114,179] name="font-face" name[115,124] content[125,167] startTag[114,125] endTag[167,179]
        childNodes: Element[125,167] name="template" name[126,134] content[155,156] startTag[125,155] endTag[156,167]
          content: DocumentFragment[0,0]
            childNodes: Text[155,156] value="c"
          attributes: Attribute[135,154] name="shadowrootmode" value="open" name[135,149] value[150,154]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```
