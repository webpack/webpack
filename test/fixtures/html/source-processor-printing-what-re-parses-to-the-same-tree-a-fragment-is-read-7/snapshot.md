## tokenizes: tokens

```
open[0,9|1,8] open[9,16|10,14|14,15]/ open[16,20|17,19] attr[23,27|28,29] open[20,30|21,22] open[30,37|31,36] close[37,41|39,40] close[41,46|43,45] close[46,56|48,55] open[56,64|57,63] open[64,71|65,70] close[71,79|73,78] open[79,83|80,82] close[83,88|85,87] end=88
```

## parses: tree

```
Document[0,88]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[9,16] name="math" mathml selfClosing name[10,14] content[16,16] startTag[9,16]
      childNodes[1]: Element[16,46] name="h2" name[17,19] content[20,41] startTag[16,20] endTag[41,46]
        childNodes: Element[20,41] name="a" name[21,22] content[30,37] startTag[20,30] endTag[37,41]
          attributes: Attribute[23,29] name="href" value="x" name[23,27] value[28,29]
          childNodes: Element[30,37] name="input" selfClosing name[31,36] content[37,37] startTag[30,37]
      childNodes[2]: Element[56,64] name="source" selfClosing name[57,63] content[64,64] startTag[56,64]
      childNodes[3]: Element[79,88] name="mi" name[80,82] content[83,83] startTag[79,83] endTag[83,88]
```

## parses: errors

```
warning[0,9]:expected-doctype-but-got-start-tag warning[0,9]:unexpected-start-tag-ignored warning[46,56]:unexpected-end-tag warning[64,71]:unexpected-start-tag-ignored warning[71,79]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<math /><h2><a href="x"><input /></a></h2><source /><mi></mi>
```

## prints {"mode":"minify"}: code

```
<math/><h2><a href=x><input></a></h2><source><mi></mi>
```

## prints {"mode":"copy"}: code

```
<caption><math/><h2><a href=x><input></a></h2></caption><source><thead></thead><mi></mi>
```

## parses {"options":{"fragmentContext":"table","scripting":true}}: tree

```
Document[0,88]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,56] name="caption" name[1,8] content[9,46] startTag[0,9] endTag[46,56]
      childNodes[0]: Element[9,16] name="math" mathml selfClosing name[10,14] content[16,16] startTag[9,16]
      childNodes[1]: Element[16,46] name="h2" name[17,19] content[20,41] startTag[16,20] endTag[41,46]
        childNodes: Element[20,41] name="a" name[21,22] content[30,37] startTag[20,30] endTag[37,41]
          attributes: Attribute[23,29] name="href" value="x" name[23,27] value[28,29]
          childNodes: Element[30,37] name="input" selfClosing name[31,36] content[37,37] startTag[30,37]
    childNodes[1]: Element[56,64] name="source" selfClosing name[57,63] content[64,64] startTag[56,64]
    childNodes[2]: Element[64,71] name="thead" name[65,70] content[71,71] startTag[64,71]
    childNodes[3]: Element[79,88] name="mi" name[80,82] content[83,83] startTag[79,83] endTag[83,88]
```

## parses {"options":{"fragmentContext":"table","scripting":true}}: errors

```
warning[56,64]:unexpected-start-tag-implies-table-voodoo warning[79,83]:unexpected-start-tag-implies-table-voodoo warning[83,88]:unexpected-end-tag-implies-table-voodoo
```
