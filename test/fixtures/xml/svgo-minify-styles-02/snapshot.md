## tokenizes: tokens

```
attr[5,7|9,13|8,9|13,14]" attr[15,20|22,48|21,22|48,49]" attr[50,57|59,70|58,59|70,71]" open[0,72|1,4] text[72,77] open[77,84|78,83] text[84,93] comment[93,287|102,284|93,102]<![CDATA[ text[287,292] close[292,300|294,299] text[300,305] open[305,312|306,311] close[312,320|314,319] text[320,325] attr[331,336|338,341|337,338|341,342]" attr[343,349|351,354|350,351|354,355]" attr[356,361|363,366|362,363|366,367]" attr[368,373|375,464|374,375|464,465]" open[325,467|326,330|465,466]/ text[467,468] close[468,474|470,473] text[474,475] end=475
```

## parses: tree

```
Document[0,475]
  childNodes: Element[0,474] name="svg" name[1,4] content[72,468] startTag[0,72] endTag[468,474]
    attributes[0]: Attribute[5,14] name="id" value="test" name[5,7] value[9,13]
    attributes[1]: Attribute[15,49] name="xmlns" value="http://www.w3.org/2000/svg" name[15,20] value[22,48]
    attributes[2]: Attribute[50,71] name="viewBox" value="0 0 100 100" name[50,57] value[59,70]
    childNodes[0]: Text[72,77] value="\n    "
    childNodes[1]: Element[77,300] name="style" name[78,83] content[84,292] startTag[77,84] endTag[292,300]
      childNodes: Text[84,292] value="\n        \n            .st0{ fill:red; padding-top: 1em; padding-right: 1em; padding-bottom: 1em; padding-left: 1em; } @media screen and (max-width: 200px) { .st0 { display: none; } }\n        \n    "
    childNodes[2]: Text[300,305] value="\n    "
    childNodes[3]: Element[305,320] name="style" name[306,311] content[312,312] startTag[305,312] endTag[312,320]
    childNodes[4]: Text[320,325] value="\n    "
    childNodes[5]: Element[325,467] name="rect" selfClosing name[326,330] content[467,467] startTag[325,467]
      attributes[0]: Attribute[331,342] name="width" value="100" name[331,336] value[338,341]
      attributes[1]: Attribute[343,355] name="height" value="100" name[343,349] value[351,354]
      attributes[2]: Attribute[356,367] name="class" value="st0" name[356,361] value[363,366]
      attributes[3]: Attribute[368,465] name="style" value="stroke-width:3; margin-top: 1em; margin-right: 1em; margin-bottom: 1em; margin-left: 1em;" name[368,373] value[375,464]
    childNodes[6]: Text[467,468] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <style>
        
            .st0{ fill:red; padding-top: 1em; padding-right: 1em; padding-bottom: 1em; padding-left: 1em; } @media screen and (max-width: 200px) { .st0 { display: none; } }
        
    </style>
    <style></style>
    <rect
  width="100" height="100" class="st0"
  style="stroke-width:3; margin-top: 1em; margin-right: 1em; margin-bottom: 1em; margin-left: 1em;"
/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <style>
        
            .st0{ fill:red; padding-top: 1em; padding-right: 1em; padding-bottom: 1em; padding-left: 1em; } @media screen and (max-width: 200px) { .st0 { display: none; } }
        
    </style>
    <style/>
    <rect width="100" height="100" class="st0" style="stroke-width:3; margin-top: 1em; margin-right: 1em; margin-bottom: 1em; margin-left: 1em;"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"sortAttributes":true,"renderEmbeddedSource":"builtin"}: code

```
<svg id="test" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><style><![CDATA[.st0{fill:red;padding:1em}@media screen and (width<=200px){.st0{display:none}}]]></style><style/><rect class="st0" height="100" style="stroke-width:3;margin:1em" width="100"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <style>
        <![CDATA[
            .st0{ fill:red; padding-top: 1em; padding-right: 1em; padding-bottom: 1em; padding-left: 1em; } @media screen and (max-width: 200px) { .st0 { display: none; } }
        ]]>
    </style>
    <style></style>
    <rect width="100" height="100" class="st0" style="stroke-width:3; margin-top: 1em; margin-right: 1em; margin-bottom: 1em; margin-left: 1em;"/>
</svg>

```
