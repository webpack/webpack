## tokenizes: tokens

```
attr[5,7|9,13|8,9|13,14]" attr[15,20|22,48|21,22|48,49]" attr[50,57|59,70|58,59|70,71]" open[0,72|1,4] text[72,77] open[77,84|78,83] text[84,179] close[179,187|181,186] text[187,192] open[192,199|193,198] text[199,277] close[277,285|279,284] text[285,290] attr[296,301|303,306|302,303|306,307]" attr[308,314|316,319|315,316|319,320]" attr[321,326|328,331|327,328|331,332]" attr[333,338|340,420|339,340|420,421]" open[290,423|291,295|421,422]/ text[423,424] close[424,430|426,429] text[430,431] end=431
```

## parses: tree

```
Document[0,431]
  childNodes: Element[0,430] name="svg" name[1,4] content[72,424] startTag[0,72] endTag[424,430]
    attributes[0]: Attribute[5,14] name="id" value="test" name[5,7] value[9,13]
    attributes[1]: Attribute[15,49] name="xmlns" value="http://www.w3.org/2000/svg" name[15,20] value[22,48]
    attributes[2]: Attribute[50,71] name="viewBox" value="0 0 100 100" name[50,57] value[59,70]
    childNodes[0]: Text[72,77] value="\n    "
    childNodes[1]: Element[77,187] name="style" name[78,83] content[84,179] startTag[77,84] endTag[179,187]
      childNodes: Text[84,179] value=".st0{ fill:red; padding-top: 1em; padding-right: 1em; padding-bottom: 1em; padding-left: 1em; }"
    childNodes[2]: Text[187,192] value="\n    "
    childNodes[3]: Element[192,285] name="style" name[193,198] content[199,277] startTag[192,199] endTag[277,285]
      childNodes: Text[199,277] value="\n        @media screen and (max-width: 200px) { .st0 { display: none; } }\n    "
    childNodes[4]: Text[285,290] value="\n    "
    childNodes[5]: Element[290,423] name="rect" selfClosing name[291,295] content[423,423] startTag[290,423]
      attributes[0]: Attribute[296,307] name="width" value="100" name[296,301] value[303,306]
      attributes[1]: Attribute[308,320] name="height" value="100" name[308,314] value[316,319]
      attributes[2]: Attribute[321,332] name="class" value="st0" name[321,326] value[328,331]
      attributes[3]: Attribute[333,421] name="style" value="stroke-width:3;margin-top:1em;margin-right:1em;margin-bottom:1em;margin-left:1em" name[333,338] value[340,420]
    childNodes[6]: Text[423,424] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <style>.st0{ fill:red; padding-top: 1em; padding-right: 1em; padding-bottom: 1em; padding-left: 1em; }</style>
    <style>
        @media screen and (max-width: 200px) { .st0 { display: none; } }
    </style>
    <rect
  width="100" height="100" class="st0"
  style="stroke-width:3;margin-top:1em;margin-right:1em;margin-bottom:1em;margin-left:1em"
/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"sortAttributes":true,"renderEmbeddedSource":"builtin"}: code

```
<svg id="test" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><style>.st0{fill:red;padding:1em}</style><style><![CDATA[@media screen and (width<=200px){.st0{display:none}}]]></style><rect class="st0" height="100" style="stroke-width:3;margin:1em" width="100"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <style>.st0{ fill:red; padding-top: 1em; padding-right: 1em; padding-bottom: 1em; padding-left: 1em; }</style>
    <style>
        @media screen and (max-width: 200px) { .st0 { display: none; } }
    </style>
    <rect width="100" height="100" class="st0" style="stroke-width:3;margin-top:1em;margin-right:1em;margin-bottom:1em;margin-left:1em"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <style>.st0{ fill:red; padding-top: 1em; padding-right: 1em; padding-bottom: 1em; padding-left: 1em; }</style>
    <style>
        @media screen and (max-width: 200px) { .st0 { display: none; } }
    </style>
    <rect width="100" height="100" class="st0" style="stroke-width:3;margin-top:1em;margin-right:1em;margin-bottom:1em;margin-left:1em"/>
</svg>

```
