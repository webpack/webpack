## tokenizes: tokens

```
attr[5,7|9,13|8,9|13,14]" attr[15,20|22,48|21,22|48,49]" attr[50,57|59,70|58,59|70,71]" open[0,72|1,4] text[72,77] open[77,84|78,83] text[84,93] comment[93,357|102,354|93,102]<![CDATA[ text[357,362] close[362,370|364,369] text[370,375] attr[381,386|388,391|387,388|391,392]" attr[393,399|401,404|400,401|404,405]" attr[406,411|413,416|412,413|416,417]" attr[418,423|425,514|424,425|514,515]" open[375,517|376,380|515,516]/ text[517,518] close[518,524|520,523] text[524,525] end=525
```

## parses: tree

```
Document[0,525]
  childNodes: Element[0,524] name="svg" name[1,4] content[72,518] startTag[0,72] endTag[518,524]
    attributes[0]: Attribute[5,14] name="id" value="test" name[5,7] value[9,13]
    attributes[1]: Attribute[15,49] name="xmlns" value="http://www.w3.org/2000/svg" name[15,20] value[22,48]
    attributes[2]: Attribute[50,71] name="viewBox" value="0 0 100 100" name[50,57] value[59,70]
    childNodes[0]: Text[72,77] value="\n    "
    childNodes[1]: Element[77,370] name="style" name[78,83] content[84,362] startTag[77,84] endTag[362,370]
      childNodes: Text[84,362] value="\n        \n            .st0{ fill:red; padding-top: 1em; padding-right: 1em; padding-bottom: 1em; padding-left: 1em; background-image: url('data:image/svg,<svg width=\"16\" height=\"16\"/>') } @media screen and (max-width: 200px) { .st0 { display: none; } }\n        \n    "
    childNodes[2]: Text[370,375] value="\n    "
    childNodes[3]: Element[375,517] name="rect" selfClosing name[376,380] content[517,517] startTag[375,517]
      attributes[0]: Attribute[381,392] name="width" value="100" name[381,386] value[388,391]
      attributes[1]: Attribute[393,405] name="height" value="100" name[393,399] value[401,404]
      attributes[2]: Attribute[406,417] name="class" value="st0" name[406,411] value[413,416]
      attributes[3]: Attribute[418,515] name="style" value="stroke-width:3; margin-top: 1em; margin-right: 1em; margin-bottom: 1em; margin-left: 1em;" name[418,423] value[425,514]
    childNodes[4]: Text[517,518] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <style>
        
            .st0{ fill:red; padding-top: 1em; padding-right: 1em; padding-bottom: 1em; padding-left: 1em; background-image: url('data:image/svg,&lt;svg width="16" height="16"/&gt;') } @media screen and (max-width: 200px) { .st0 { display: none; } }
        
    </style>
    <rect
  width="100" height="100" class="st0"
  style="stroke-width:3; margin-top: 1em; margin-right: 1em; margin-bottom: 1em; margin-left: 1em;"
/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"sortAttributes":true,"renderEmbeddedSource":"builtin"}: code

```
<svg id="test" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><style><![CDATA[.st0{fill:red;background-image:url('data:image/svg,<svg width="16" height="16"/>');padding:1em}@media screen and (width<=200px){.st0{display:none}}]]></style><rect class="st0" height="100" style="stroke-width:3;margin:1em" width="100"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <style>
        
            .st0{ fill:red; padding-top: 1em; padding-right: 1em; padding-bottom: 1em; padding-left: 1em; background-image: url('data:image/svg,&lt;svg width="16" height="16"/&gt;') } @media screen and (max-width: 200px) { .st0 { display: none; } }
        
    </style>
    <rect width="100" height="100" class="st0" style="stroke-width:3; margin-top: 1em; margin-right: 1em; margin-bottom: 1em; margin-left: 1em;"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <style>
        <![CDATA[
            .st0{ fill:red; padding-top: 1em; padding-right: 1em; padding-bottom: 1em; padding-left: 1em; background-image: url('data:image/svg,<svg width="16" height="16"/>') } @media screen and (max-width: 200px) { .st0 { display: none; } }
        ]]>
    </style>
    <rect width="100" height="100" class="st0" style="stroke-width:3; margin-top: 1em; margin-right: 1em; margin-bottom: 1em; margin-left: 1em;"/>
</svg>

```
