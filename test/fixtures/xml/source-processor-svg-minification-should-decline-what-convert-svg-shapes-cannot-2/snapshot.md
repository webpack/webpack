## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,48|50,51|49,50|51,52]" attr[53,58|60,70|59,60|70,71]" open[40,73|41,45|71,72]/ attr[79,84|86,87|85,86|87,88]" attr[89,95|97,98|96,97|98,99]" attr[100,101|103,107|102,103|107,108]" open[73,110|74,78|108,109]/ close[110,116|112,115] end=116
```

## parses: tree

```
Document[0,116]
  childNodes: Element[0,116] name="svg" name[1,4] content[40,110] startTag[0,40] endTag[110,116]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,73] name="line" selfClosing name[41,45] content[73,73] startTag[40,73]
      attributes[0]: Attribute[46,52] name="x2" value="1" name[46,48] value[50,51]
      attributes[1]: Attribute[53,71] name="style" value="stroke:red" name[53,58] value[60,70]
    childNodes[1]: Element[73,110] name="rect" selfClosing name[74,78] content[110,110] startTag[73,110]
      attributes[0]: Attribute[79,88] name="width" value="1" name[79,84] value[86,87]
      attributes[1]: Attribute[89,99] name="height" value="1" name[89,95] value[97,98]
      attributes[2]: Attribute[100,108] name="d" value="M0 0" name[100,101] value[103,107]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><line x2="1" style="stroke:red"/><rect width="1" height="1" d="M0 0"/></svg>
```
