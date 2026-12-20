## tokenizes: tokens

```
attr[5,7|9,13|8,9|13,14]" attr[15,20|22,48|21,22|48,49]" attr[50,57|59,70|58,59|70,71]" open[0,72|1,4] text[72,77] open[77,84|78,83] close[84,92|86,91] text[92,97] open[97,104|98,103] close[104,112|106,111] text[112,117] open[117,124|118,123] text[124,159] close[159,167|161,166] text[167,172] open[172,179|173,178] close[179,187|181,186] text[187,192] open[192,199|193,198] close[199,207|201,206] text[207,212] attr[218,223|225,228|224,225|228,229]" attr[230,236|238,241|237,238|241,242]" attr[243,248|250,253|249,250|253,254]" attr[255,260|262,342|261,262|342,343]" open[212,345|213,217|343,344]/ text[345,346] close[346,352|348,351] text[352,353] end=353
```

## parses: tree

```
Document[0,353]
  childNodes: Element[0,352] name="svg" name[1,4] content[72,346] startTag[0,72] endTag[346,352]
    attributes[0]: Attribute[5,14] name="id" value="test" name[5,7] value[9,13]
    attributes[1]: Attribute[15,49] name="xmlns" value="http://www.w3.org/2000/svg" name[15,20] value[22,48]
    attributes[2]: Attribute[50,71] name="viewBox" value="0 0 100 100" name[50,57] value[59,70]
    childNodes[0]: Text[72,77] value="\n    "
    childNodes[1]: Element[77,92] name="style" name[78,83] content[84,84] startTag[77,84] endTag[84,92]
    childNodes[2]: Text[92,97] value="\n    "
    childNodes[3]: Element[97,112] name="style" name[98,103] content[104,104] startTag[97,104] endTag[104,112]
    childNodes[4]: Text[112,117] value="\n    "
    childNodes[5]: Element[117,167] name="style" name[118,123] content[124,159] startTag[117,124] endTag[159,167]
      childNodes: Text[124,159] value="\n        .test { color: red; }\n    "
    childNodes[6]: Text[167,172] value="\n    "
    childNodes[7]: Element[172,187] name="style" name[173,178] content[179,179] startTag[172,179] endTag[179,187]
    childNodes[8]: Text[187,192] value="\n    "
    childNodes[9]: Element[192,207] name="style" name[193,198] content[199,199] startTag[192,199] endTag[199,207]
    childNodes[10]: Text[207,212] value="\n    "
    childNodes[11]: Element[212,345] name="rect" selfClosing name[213,217] content[345,345] startTag[212,345]
      attributes[0]: Attribute[218,229] name="width" value="100" name[218,223] value[225,228]
      attributes[1]: Attribute[230,242] name="height" value="100" name[230,236] value[238,241]
      attributes[2]: Attribute[243,254] name="class" value="st0" name[243,248] value[250,253]
      attributes[3]: Attribute[255,343] name="style" value="stroke-width:3;margin-top:1em;margin-right:1em;margin-bottom:1em;margin-left:1em" name[255,260] value[262,342]
    childNodes[12]: Text[345,346] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <style></style>
    <style></style>
    <style>
        .test { color: red; }
    </style>
    <style></style>
    <style></style>
    <rect
  width="100" height="100" class="st0"
  style="stroke-width:3;margin-top:1em;margin-right:1em;margin-bottom:1em;margin-left:1em"
/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <style/>
    <style/>
    <style>
        .test { color: red; }
    </style>
    <style/>
    <style/>
    <rect width="100" height="100" class="st0" style="stroke-width:3;margin-top:1em;margin-right:1em;margin-bottom:1em;margin-left:1em"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"sortAttributes":true,"renderEmbeddedSource":"builtin"}: code

```
<svg id="test" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><style/><style/><style>.test{color:red}</style><style/><style/><rect class="st0" height="100" style="stroke-width:3;margin:1em" width="100"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <style></style>
    <style></style>
    <style>
        .test { color: red; }
    </style>
    <style></style>
    <style></style>
    <rect width="100" height="100" class="st0" style="stroke-width:3;margin-top:1em;margin-right:1em;margin-bottom:1em;margin-left:1em"/>
</svg>

```
