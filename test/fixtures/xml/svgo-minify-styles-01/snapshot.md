## tokenizes: tokens

```
attr[5,7|9,13|8,9|13,14]" attr[15,20|22,48|21,22|48,49]" attr[50,57|59,70|58,59|70,71]" open[0,72|1,4] text[72,77] open[77,84|78,83] text[84,258] close[258,266|260,265] text[266,271] attr[277,282|284,287|283,284|287,288]" attr[289,295|297,300|296,297|300,301]" attr[302,307|309,312|308,309|312,313]" attr[314,319|321,410|320,321|410,411]" open[271,413|272,276|411,412]/ text[413,414] close[414,420|416,419] text[420,421] end=421
```

## parses: tree

```
Document[0,421]
  childNodes: Element[0,420] name="svg" name[1,4] content[72,414] startTag[0,72] endTag[414,420]
    attributes[0]: Attribute[5,14] name="id" value="test" name[5,7] value[9,13]
    attributes[1]: Attribute[15,49] name="xmlns" value="http://www.w3.org/2000/svg" name[15,20] value[22,48]
    attributes[2]: Attribute[50,71] name="viewBox" value="0 0 100 100" name[50,57] value[59,70]
    childNodes[0]: Text[72,77] value="\n    "
    childNodes[1]: Element[77,266] name="style" name[78,83] content[84,258] startTag[77,84] endTag[258,266]
      childNodes: Text[84,258] value="\n        .st0{ fill:red; padding-top: 1em; padding-right: 1em; padding-bottom: 1em; padding-left: 1em; } @media screen and (max-width: 200px) { .st0 { display: none; } }\n    "
    childNodes[2]: Text[266,271] value="\n    "
    childNodes[3]: Element[271,413] name="rect" selfClosing name[272,276] content[413,413] startTag[271,413]
      attributes[0]: Attribute[277,288] name="width" value="100" name[277,282] value[284,287]
      attributes[1]: Attribute[289,301] name="height" value="100" name[289,295] value[297,300]
      attributes[2]: Attribute[302,313] name="class" value="st0" name[302,307] value[309,312]
      attributes[3]: Attribute[314,411] name="style" value="stroke-width:3; margin-top: 1em; margin-right: 1em; margin-bottom: 1em; margin-left: 1em;" name[314,319] value[321,410]
    childNodes[4]: Text[413,414] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <style>
        .st0{ fill:red; padding-top: 1em; padding-right: 1em; padding-bottom: 1em; padding-left: 1em; } @media screen and (max-width: 200px) { .st0 { display: none; } }
    </style>
    <rect
  width="100" height="100" class="st0"
  style="stroke-width:3; margin-top: 1em; margin-right: 1em; margin-bottom: 1em; margin-left: 1em;"
/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"sortAttributes":true,"renderEmbeddedSource":"builtin"}: code

```
<svg id="test" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><style><![CDATA[.st0{fill:red;padding:1em}@media screen and (width<=200px){.st0{display:none}}]]></style><rect class="st0" height="100" style="stroke-width:3;margin:1em" width="100"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <style>
        .st0{ fill:red; padding-top: 1em; padding-right: 1em; padding-bottom: 1em; padding-left: 1em; } @media screen and (max-width: 200px) { .st0 { display: none; } }
    </style>
    <rect width="100" height="100" class="st0" style="stroke-width:3; margin-top: 1em; margin-right: 1em; margin-bottom: 1em; margin-left: 1em;"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <style>
        .st0{ fill:red; padding-top: 1em; padding-right: 1em; padding-bottom: 1em; padding-left: 1em; } @media screen and (max-width: 200px) { .st0 { display: none; } }
    </style>
    <rect width="100" height="100" class="st0" style="stroke-width:3; margin-top: 1em; margin-right: 1em; margin-bottom: 1em; margin-left: 1em;"/>
</svg>

```
