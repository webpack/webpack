## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,67|69,72|68,69|72,73]" attr[74,76|78,85|77,78|85,86]" attr[87,92|94,120|93,94|120,121]" attr[122,133|135,163|134,135|163,164]" attr[165,166|168,169|167,168|169,170]" attr[171,172|174,175|173,174|175,176]" attr[177,184|186,205|185,186|205,206]" attr[207,216|218,226|217,218|226,227]" open[55,228|56,59] text[228,231] open[231,234|232,233] text[234,239] attr[242,251|253,267|252,253|267,268]" open[239,269|240,241] text[269,276] attr[282,283|285,289|284,285|289,290]" attr[291,295|297,304|296,297|304,305]" attr[306,312|314,318|313,314|318,319]" attr[320,332|334,336|333,334|336,337]" attr[338,355|357,359|356,357|359,360]" open[276,362|277,281|360,361]/ text[362,367] close[367,371|369,370] text[371,376] attr[379,388|390,404|389,390|404,405]" open[376,406|377,378] text[406,413] open[413,416|414,415] text[416,425] attr[431,438|440,442|439,440|442,443]" attr[444,453|455,469|454,455|469,470]" attr[471,475|477,481|476,477|481,482]" attr[483,484|486,490|485,486|490,491]" open[425,493|426,430|491,492]/ text[493,500] close[500,504|502,503] text[504,509] close[509,513|511,512] text[513,516] close[516,520|518,519] text[520,521] close[521,527|523,526] text[527,528] end=528
```

## parses: tree

```
Document[0,528]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,527] name="svg" name[56,59] content[228,521] startTag[55,228] endTag[521,527]
    attributes[0]: Attribute[60,73] name="version" value="1.1" name[60,67] value[69,72]
    attributes[1]: Attribute[74,86] name="id" value="Layer_1" name[74,76] value[78,85]
    attributes[2]: Attribute[87,121] name="xmlns" value="http://www.w3.org/2000/svg" name[87,92] value[94,120]
    attributes[3]: Attribute[122,164] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[122,133] value[135,163]
    attributes[4]: Attribute[165,170] name="x" value="0" name[165,166] value[168,169]
    attributes[5]: Attribute[171,176] name="y" value="0" name[171,172] value[174,175]
    attributes[6]: Attribute[177,206] name="viewBox" value="0 0 141.732 141.732" name[177,184] value[186,205]
    attributes[7]: Attribute[207,227] name="xml:space" value="preserve" name[207,216] value[218,226]
    childNodes[0]: Text[228,231] value="\n  "
    childNodes[1]: Element[231,520] name="g" name[232,233] content[234,516] startTag[231,234] endTag[516,520]
      childNodes[0]: Text[234,239] value="\n    "
      childNodes[1]: Element[239,371] name="g" name[240,241] content[269,367] startTag[239,269] endTag[367,371]
        attributes: Attribute[242,268] name="clip-path" value="url(#SVGID_2_)" name[242,251] value[253,267]
        childNodes[0]: Text[269,276] value="\n      "
        childNodes[1]: Element[276,362] name="path" selfClosing name[277,281] content[362,362] startTag[276,362]
          attributes[0]: Attribute[282,290] name="d" value="M1,1" name[282,283] value[285,289]
          attributes[1]: Attribute[291,305] name="fill" value="#fdebc8" name[291,295] value[297,304]
          attributes[2]: Attribute[306,319] name="stroke" value="#000" name[306,312] value[314,318]
          attributes[3]: Attribute[320,337] name="stroke-width" value=".5" name[320,332] value[334,336]
          attributes[4]: Attribute[338,360] name="stroke-miterlimit" value="10" name[338,355] value[357,359]
        childNodes[2]: Text[362,367] value="\n    "
      childNodes[2]: Text[371,376] value="\n    "
      childNodes[3]: Element[376,513] name="g" name[377,378] content[406,509] startTag[376,406] endTag[509,513]
        attributes: Attribute[379,405] name="clip-path" value="url(#SVGID_2_)" name[379,388] value[390,404]
        childNodes[0]: Text[406,413] value="\n      "
        childNodes[1]: Element[413,504] name="g" name[414,415] content[416,500] startTag[413,416] endTag[500,504]
          childNodes[0]: Text[416,425] value="\n        "
          childNodes[1]: Element[425,493] name="path" selfClosing name[426,430] content[493,493] startTag[425,493]
            attributes[0]: Attribute[431,443] name="opacity" value=".5" name[431,438] value[440,442]
            attributes[1]: Attribute[444,470] name="clip-path" value="url(#SVGID_4_)" name[444,453] value[455,469]
            attributes[2]: Attribute[471,482] name="fill" value="#fff" name[471,475] value[477,481]
            attributes[3]: Attribute[483,491] name="d" value="M1,1" name[483,484] value[486,490]
          childNodes[2]: Text[493,500] value="\n      "
        childNodes[2]: Text[504,509] value="\n    "
      childNodes[4]: Text[513,516] value="\n  "
    childNodes[2]: Text[520,521] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg
  version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg"
  xmlns:xlink="http://www.w3.org/1999/xlink" x="0" y="0"
  viewBox="0 0 141.732 141.732" xml:space="preserve"
>
  <g>
    <g clip-path="url(#SVGID_2_)">
      <path
  d="M1,1" fill="#fdebc8" stroke="#000" stroke-width=".5" stroke-miterlimit="10"
/>
    </g>
    <g clip-path="url(#SVGID_2_)">
      <g>
        <path opacity=".5" clip-path="url(#SVGID_4_)" fill="#fff" d="M1,1"/>
      </g>
    </g>
  </g>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0" y="0" viewBox="0 0 141.732 141.732" xml:space="preserve">
  <g>
    <g clip-path="url(#SVGID_2_)">
      <path d="M1,1" fill="#fdebc8" stroke="#000" stroke-width=".5" stroke-miterlimit="10"/>
    </g>
    <g clip-path="url(#SVGID_2_)">
      <g>
        <path opacity=".5" clip-path="url(#SVGID_4_)" fill="#fff" d="M1,1"/>
      </g>
    </g>
  </g>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg id="Layer_1" viewBox="0 0 141.732 141.732" xml:space="preserve" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#SVGID_2_)"><path d="M1 1" fill="#fdebc8" stroke="#000" stroke-miterlimit="10" stroke-width=".5"/></g><g clip-path="url(#SVGID_2_)"><path clip-path="url(#SVGID_4_)" d="M1 1" fill="#fff" opacity=".5"/></g></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0" y="0" viewBox="0 0 141.732 141.732" xml:space="preserve">
  <g>
    <g clip-path="url(#SVGID_2_)">
      <path d="M1,1" fill="#fdebc8" stroke="#000" stroke-width=".5" stroke-miterlimit="10"/>
    </g>
    <g clip-path="url(#SVGID_2_)">
      <g>
        <path opacity=".5" clip-path="url(#SVGID_4_)" fill="#fff" d="M1,1"/>
      </g>
    </g>
  </g>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0" y="0" viewBox="0 0 141.732 141.732" xml:space="preserve">
  <g>
    <g clip-path="url(#SVGID_2_)">
      <path d="M1,1" fill="#fdebc8" stroke="#000" stroke-width=".5" stroke-miterlimit="10"/>
    </g>
    <g clip-path="url(#SVGID_2_)">
      <g>
        <path opacity=".5" clip-path="url(#SVGID_4_)" fill="#fff" d="M1,1"/>
      </g>
    </g>
  </g>
</svg>

```
