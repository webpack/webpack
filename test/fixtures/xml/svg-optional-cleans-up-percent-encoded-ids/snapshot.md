## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,46|41,45] attr[52,54|56,58|55,56|58,59]" attr[60,61|63,71|62,63|71,72]" attr[73,79|81,86|80,81|86,87]" open[46,89|47,51|87,88]/ attr[95,97|99,101|98,99|101,102]" attr[103,104|106,112|105,106|112,113]" open[89,115|90,94|113,114]/ close[115,122|117,121] attr[127,131|133,152|132,133|152,153]" open[122,155|123,126|153,154]/ attr[160,164|166,169|165,166|169,170]" open[155,172|156,159|170,171]/ attr[178,183|185,186|184,185|186,187]" attr[188,194|196,197|195,196|197,198]" attr[199,203|205,209|204,205|209,210]" open[172,212|173,177|210,211]/ close[212,218|214,217] text[218,219] end=219
```

## parses: tree

```
Document[0,219]
  childNodes: Element[0,218] name="svg" name[1,4] content[40,212] startTag[0,40] endTag[212,218]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,122] name="defs" name[41,45] content[46,115] startTag[40,46] endTag[115,122]
      childNodes[0]: Element[46,89] name="path" selfClosing name[47,51] content[89,89] startTag[46,89]
        attributes[0]: Attribute[52,59] name="id" value="人口" name[52,54] value[56,58]
        attributes[1]: Attribute[60,72] name="d" value="M1 1l2 2" name[60,61] value[63,71]
        attributes[2]: Attribute[73,87] name="stroke" value="black" name[73,79] value[81,86]
      childNodes[1]: Element[89,115] name="path" selfClosing name[90,94] content[115,115] startTag[89,115]
        attributes[0]: Attribute[95,102] name="id" value="x%" name[95,97] value[99,101]
        attributes[1]: Attribute[103,113] name="d" value="M0 0h1" name[103,104] value[106,112]
    childNodes[1]: Element[122,155] name="use" selfClosing name[123,126] content[155,155] startTag[122,155]
      attributes: Attribute[127,153] name="href" value="#%E4%BA%BA%E5%8F%A3" name[127,131] value[133,152]
    childNodes[2]: Element[155,172] name="use" selfClosing name[156,159] content[172,172] startTag[155,172]
      attributes: Attribute[160,170] name="href" value="#x%" name[160,164] value[166,169]
    childNodes[3]: Element[172,212] name="rect" selfClosing name[173,177] content[212,212] startTag[172,212]
      attributes[0]: Attribute[178,187] name="width" value="1" name[178,183] value[185,186]
      attributes[1]: Attribute[188,198] name="height" value="1" name[188,194] value[196,197]
      attributes[2]: Attribute[199,210] name="fill" value="#abc" name[199,203] value[205,209]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><defs><path id="人口" d="M1 1l2 2" stroke="black"/><path id="x%" d="M0 0h1"/></defs><use href="#%E4%BA%BA%E5%8F%A3"/><use href="#x%"/><rect width="1" height="1" fill="#abc"/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgIds":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><defs><path id="a" d="M1 1l2 2" stroke="black"/><path id="b" d="M0 0h1"/></defs><use href="#a"/><use href="#b"/><rect width="1" height="1" fill="#abc"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><defs><path id="人口" d="M1 1l2 2" stroke="black"/><path id="x%" d="M0 0h1"/></defs><use href="#%E4%BA%BA%E5%8F%A3"/><use href="#x%"/><rect width="1" height="1" fill="#abc"/></svg>

```
