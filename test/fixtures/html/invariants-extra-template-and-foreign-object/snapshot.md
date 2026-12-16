## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] text[22,25] open[25,31|26,30] text[31,36] attr[46,48|50,54|49,50|54,55]" open[36,56|37,45] text[56,63] attr[72,77|79,83|78,79|83,84]" open[63,85|64,71] open[85,91|86,90] close[91,98|93,97] close[98,108|100,107] text[108,113] close[113,124|115,123] text[124,129] attr[134,141|143,152|142,143|152,153]" open[129,154|130,133] text[154,161] attr[176,181|183,185|182,183|185,186]" attr[187,193|195,197|194,195|197,198]" open[161,199|162,175] text[199,208] attr[213,218|220,248|219,220|248,249]" open[208,250|209,212] text[250,260] close[260,266|262,265] text[266,273] close[273,289|275,288] text[289,294] close[294,300|296,299] text[300,303] close[303,310|305,309] text[310,311] close[311,318|313,317] text[318,319] end=319
```

## parses: tree

```
Document[0,319]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,319] name="html" name[17,21] content[22,319] startTag[16,22]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[25,319] name="body" name[26,30] content[31,319] startTag[25,31]
      childNodes[0]: Text[31,36] value="\n    "
      childNodes[1]: Element[36,124] name="template" name[37,45] content[56,113] startTag[36,56] endTag[113,124]
        content: DocumentFragment[0,0]
          childNodes[0]: Text[56,63] value="\n      "
          childNodes[1]: Element[63,108] name="section" name[64,71] content[85,98] startTag[63,85] endTag[98,108]
            attributes: Attribute[72,84] name="class" value="card" name[72,77] value[79,83]
            childNodes: Element[85,98] name="slot" name[86,90] content[91,91] startTag[85,91] endTag[91,98]
          childNodes[2]: Text[108,113] value="\n    "
        attributes: Attribute[46,55] name="id" value="card" name[46,48] value[50,54]
      childNodes[2]: Text[124,129] value="\n    "
      childNodes[3]: Element[129,300] name="svg" svg name[130,133] content[154,294] startTag[129,154] endTag[294,300]
        attributes: Attribute[134,153] name="viewBox" value="0 0 10 10" name[134,141] value[143,152]
        childNodes[0]: Text[154,161] value="\n      "
        childNodes[1]: Element[161,289] name="foreignObject" svg name[162,175] content[199,289] startTag[161,199]
          attributes[0]: Attribute[176,186] name="width" value="10" name[176,181] value[183,185]
          attributes[1]: Attribute[187,198] name="height" value="10" name[187,193] value[195,197]
          childNodes[0]: Text[199,208] value="\n        "
          childNodes[1]: Element[208,266] name="div" name[209,212] content[250,260] startTag[208,250] endTag[260,266]
            attributes: Attribute[213,249] name="xmlns" value="http://www.w3.org/1999/xhtml" name[213,218] value[220,248]
            childNodes: Text[250,260] value="xhtml text"
          childNodes[2]: Text[266,273] value="\n      "
        childNodes[2]: Text[289,294] value="\n    "
      childNodes[4]: Text[300,319] value="\n  \n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html>
  <body>
    <template id="card">
      <section class="card"><slot></slot></section>
    </template>
    <svg viewBox="0 0 10 10">
      <foreignObject width="10" height="10">
        <div xmlns="http://www.w3.org/1999/xhtml">xhtml text</div>
      </foreignObject>
    </svg>
  </body>
</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html><body>
    <template id=card>
      <section class=card><slot></slot></section>
    </template>
    <svg viewBox="0 0 10 10">
      <foreignObject width=10 height=10>
        <div xmlns=http://www.w3.org/1999/xhtml>xhtml text</div>
      </foreignObject>
    </svg>
  

</body></html>
```

## prints {"mode":"copy"}: code

```
<!doctype html>
<html>
  <body>
    <template id="card">
      <section class="card"><slot></slot></section>
    </template>
    <svg viewBox="0 0 10 10">
      <foreignObject width="10" height="10">
        <div xmlns="http://www.w3.org/1999/xhtml">xhtml text</div>
      </foreignObject>
    </svg>
  </body>
</html>

```
