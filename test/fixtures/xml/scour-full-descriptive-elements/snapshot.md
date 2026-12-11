## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[52,65|67,93|66,67|93,94]" open[45,95|46,51] text[95,102] open[102,117|103,116] text[117,144] close[144,160|146,159] text[160,167] open[167,181|168,180] text[181,225] close[225,240|227,239] text[240,245] close[245,253|247,252] text[253,258] attr[264,276|278,303|277,278|303,304]" open[258,305|259,263] text[305,312] open[312,326|313,325] text[326,353] close[353,368|355,367] text[368,375] open[375,388|376,387] text[388,416] open[416,429|417,428] text[429,450] close[450,464|452,463] text[464,471] close[471,485|473,484] text[485,490] close[490,497|492,496] text[497,502] open[502,512|503,511] text[512,519] attr[539,548|552,595|551,552|595,596]" attr[608,618|622,659|621,622|659,660]" attr[672,680|684,716|683,684|716,717]" open[519,719|520,527] text[719,728] attr[745,750|752,776|751,752|776,777]" attr[791,799|801,806|800,801|806,807]" attr[821,835|837,883|836,837|883,884]" attr[898,910|912,918|911,912|918,919]" attr[933,940|942,952|941,942|952,953]" attr[967,976|978,991|977,978|991,992]" attr[1006,1017|1019,1021|1018,1019|1021,1022]" open[728,1024|729,744] text[1024,1035] open[1035,1047|1036,1046] text[1047,1060] open[1060,1069|1061,1068] text[1069,1084] open[1084,1092|1085,1091] text[1092,1098] close[1098,1107|1100,1106] text[1107,1120] close[1120,1130|1122,1129] text[1130,1141] close[1141,1154|1143,1153] text[1154,1163] close[1163,1181|1165,1180] text[1181,1188] close[1188,1198|1190,1197] text[1198,1203] close[1203,1214|1205,1213] text[1214,1215] close[1215,1221|1217,1220] text[1221,1222] end=1222
```

## parses: tree

```
Document[0,1222]
  childNodes: Element[0,1221] name="svg" name[1,4] content[40,1215] startTag[0,40] endTag[1215,1221]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,253] name="title" name[46,51] content[95,245] startTag[45,95] endTag[245,253]
      attributes: Attribute[52,94] name="xmlns:mytitle" value="http://example.org/mytitle" name[52,65] value[67,93]
      childNodes[0]: Text[95,102] value="\n      "
      childNodes[1]: Element[102,160] name="mytitle:title" name[103,116] content[117,144] startTag[102,117] endTag[144,160]
        childNodes: Text[117,144] value="This is an example SVG file"
      childNodes[2]: Text[160,167] value="\n      "
      childNodes[3]: Element[167,240] name="mytitle:desc" name[168,180] content[181,225] startTag[167,181] endTag[225,240]
        childNodes: Text[181,225] value="Unit test for Scour's --remove-titles option"
      childNodes[4]: Text[240,245] value="\n    "
    childNodes[2]: Text[253,258] value="\n    "
    childNodes[3]: Element[258,497] name="desc" name[259,263] content[305,490] startTag[258,305] endTag[490,497]
      attributes: Attribute[264,304] name="xmlns:mydesc" value="http://example.org/mydesc" name[264,276] value[278,303]
      childNodes[0]: Text[305,312] value="\n      "
      childNodes[1]: Element[312,368] name="mydesc:title" name[313,325] content[326,353] startTag[312,326] endTag[353,368]
        childNodes: Text[326,353] value="This is an example SVG file"
      childNodes[2]: Text[368,375] value="\n      "
      childNodes[3]: Element[375,485] name="mydesc:para" name[376,387] content[388,471] startTag[375,388] endTag[471,485]
        childNodes[0]: Text[388,416] value="Unit test for Scour's\n      "
        childNodes[1]: Element[416,464] name="mydesc:emph" name[417,428] content[429,450] startTag[416,429] endTag[450,464]
          childNodes: Text[429,450] value="--remove-descriptions"
        childNodes[2]: Text[464,471] value=" option"
      childNodes[4]: Text[485,490] value="\n    "
    childNodes[4]: Text[497,502] value="\n    "
    childNodes[5]: Element[502,1214] name="metadata" name[503,511] content[512,1203] startTag[502,512] endTag[1203,1214]
      childNodes[0]: Text[512,519] value="\n      "
      childNodes[1]: Element[519,1198] name="rdf:RDF" name[520,527] content[719,1188] startTag[519,719] endTag[1188,1198]
        attributes[0]: Attribute[539,596] name="xmlns:rdf" value="http://www.w3.org/1999/02/22-rdf-syntax-ns#" name[539,548] value[552,595]
        attributes[1]: Attribute[608,660] name="xmlns:rdfs" value="http://www.w3.org/2000/01/rdf-schema#" name[608,618] value[622,659]
        attributes[2]: Attribute[672,717] name="xmlns:dc" value="http://purl.org/dc/elements/1.1/" name[672,680] value[684,716]
        childNodes[0]: Text[719,728] value="\n        "
        childNodes[1]: Element[728,1181] name="rdf:Description" name[729,744] content[1024,1163] startTag[728,1024] endTag[1163,1181]
          attributes[0]: Attribute[745,777] name="about" value="http://example.org/myfoo" name[745,750] value[752,776]
          attributes[1]: Attribute[791,807] name="dc:title" value="MyFoo" name[791,799] value[801,806]
          attributes[2]: Attribute[821,884] name="dc:description" value="Unit test for Scour's --remove-metadata option" name[821,835] value[837,883]
          attributes[3]: Attribute[898,919] name="dc:publisher" value="No One" name[898,910] value[912,918]
          attributes[4]: Attribute[933,953] name="dc:date" value="2010-06-09" name[933,940] value[942,952]
          attributes[5]: Attribute[967,992] name="dc:format" value="image/svg+xml" name[967,976] value[978,991]
          attributes[6]: Attribute[1006,1022] name="dc:language" value="en" name[1006,1017] value[1019,1021]
          childNodes[0]: Text[1024,1035] value="\n          "
          childNodes[1]: Element[1035,1154] name="dc:creator" name[1036,1046] content[1047,1141] startTag[1035,1047] endTag[1141,1154]
            childNodes[0]: Text[1047,1060] value="\n            "
            childNodes[1]: Element[1060,1130] name="rdf:Bag" name[1061,1068] content[1069,1120] startTag[1060,1069] endTag[1120,1130]
              childNodes[0]: Text[1069,1084] value="\n              "
              childNodes[1]: Element[1084,1107] name="rdf:li" name[1085,1091] content[1092,1098] startTag[1084,1092] endTag[1098,1107]
                childNodes: Text[1092,1098] value="No One"
              childNodes[2]: Text[1107,1120] value="\n            "
            childNodes[2]: Text[1130,1141] value="\n          "
          childNodes[2]: Text[1154,1163] value="\n        "
        childNodes[2]: Text[1181,1188] value="\n      "
      childNodes[2]: Text[1198,1203] value="\n    "
    childNodes[6]: Text[1214,1215] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <title xmlns:mytitle="http://example.org/mytitle">
      <mytitle:title>This is an example SVG file</mytitle:title>
      <mytitle:desc>Unit test for Scour's --remove-titles option</mytitle:desc>
    </title>
    <desc xmlns:mydesc="http://example.org/mydesc">
      <mydesc:title>This is an example SVG file</mydesc:title>
      <mydesc:para>Unit test for Scour's
      <mydesc:emph>--remove-descriptions</mydesc:emph> option</mydesc:para>
    </desc>
    <metadata>
      <rdf:RDF
  xmlns:rdf = "http://www.w3.org/1999/02/22-rdf-syntax-ns#"
  xmlns:rdfs = "http://www.w3.org/2000/01/rdf-schema#"
  xmlns:dc = "http://purl.org/dc/elements/1.1/"
>
        <rdf:Description
  about="http://example.org/myfoo" dc:title="MyFoo"
  dc:description="Unit test for Scour's --remove-metadata option"
  dc:publisher="No One" dc:date="2010-06-09" dc:format="image/svg+xml"
  dc:language="en"
>
          <dc:creator>
            <rdf:Bag>
              <rdf:li>No One</rdf:li>
            </rdf:Bag>
          </dc:creator>
        </rdf:Description>
      </rdf:RDF>
    </metadata>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <title xmlns:mytitle="http://example.org/mytitle">
      <mytitle:title>This is an example SVG file</mytitle:title>
      <mytitle:desc>Unit test for Scour's --remove-titles option</mytitle:desc>
    </title>
    <desc xmlns:mydesc="http://example.org/mydesc">
      <mydesc:title>This is an example SVG file</mydesc:title>
      <mydesc:para>Unit test for Scour's
      <mydesc:emph>--remove-descriptions</mydesc:emph> option</mydesc:para>
    </desc>
    <metadata>
      <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns:rdfs="http://www.w3.org/2000/01/rdf-schema#" xmlns:dc="http://purl.org/dc/elements/1.1/">
        <rdf:Description about="http://example.org/myfoo" dc:title="MyFoo" dc:description="Unit test for Scour's --remove-metadata option" dc:publisher="No One" dc:date="2010-06-09" dc:format="image/svg+xml" dc:language="en">
          <dc:creator>
            <rdf:Bag>
              <rdf:li>No One</rdf:li>
            </rdf:Bag>
          </dc:creator>
        </rdf:Description>
      </rdf:RDF>
    </metadata>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><title xmlns:mytitle="http://example.org/mytitle">
      <mytitle:title>This is an example SVG file</mytitle:title>
      <mytitle:desc>Unit test for Scour's --remove-titles option</mytitle:desc>
    </title><desc xmlns:mydesc="http://example.org/mydesc">
      <mydesc:title>This is an example SVG file</mydesc:title>
      <mydesc:para>Unit test for Scour's
      <mydesc:emph>--remove-descriptions</mydesc:emph> option</mydesc:para>
    </desc></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <title xmlns:mytitle="http://example.org/mytitle">
      <mytitle:title>This is an example SVG file</mytitle:title>
      <mytitle:desc>Unit test for Scour's --remove-titles option</mytitle:desc>
    </title>
    <desc xmlns:mydesc="http://example.org/mydesc">
      <mydesc:title>This is an example SVG file</mydesc:title>
      <mydesc:para>Unit test for Scour's
      <mydesc:emph>--remove-descriptions</mydesc:emph> option</mydesc:para>
    </desc>
    <metadata>
      <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns:rdfs="http://www.w3.org/2000/01/rdf-schema#" xmlns:dc="http://purl.org/dc/elements/1.1/">
        <rdf:Description about="http://example.org/myfoo" dc:title="MyFoo" dc:description="Unit test for Scour's --remove-metadata option" dc:publisher="No One" dc:date="2010-06-09" dc:format="image/svg+xml" dc:language="en">
          <dc:creator>
            <rdf:Bag>
              <rdf:li>No One</rdf:li>
            </rdf:Bag>
          </dc:creator>
        </rdf:Description>
      </rdf:RDF>
    </metadata>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <title xmlns:mytitle="http://example.org/mytitle">
      <mytitle:title>This is an example SVG file</mytitle:title>
      <mytitle:desc>Unit test for Scour's --remove-titles option</mytitle:desc>
    </title>
    <desc xmlns:mydesc="http://example.org/mydesc">
      <mydesc:title>This is an example SVG file</mydesc:title>
      <mydesc:para>Unit test for Scour's
      <mydesc:emph>--remove-descriptions</mydesc:emph> option</mydesc:para>
    </desc>
    <metadata>
      <rdf:RDF
           xmlns:rdf = "http://www.w3.org/1999/02/22-rdf-syntax-ns#"
           xmlns:rdfs = "http://www.w3.org/2000/01/rdf-schema#"
           xmlns:dc = "http://purl.org/dc/elements/1.1/" >
        <rdf:Description about="http://example.org/myfoo"
             dc:title="MyFoo"
             dc:description="Unit test for Scour's --remove-metadata option"
             dc:publisher="No One"
             dc:date="2010-06-09"
             dc:format="image/svg+xml"
             dc:language="en" >
          <dc:creator>
            <rdf:Bag>
              <rdf:li>No One</rdf:li>
            </rdf:Bag>
          </dc:creator>
        </rdf:Description>
      </rdf:RDF>
    </metadata>
</svg>

```
