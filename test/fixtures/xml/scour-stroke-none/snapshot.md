## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" open[55,95|56,59] text[95,97] attr[103,105|107,108|106,107|108,109]" attr[110,114|116,121|115,116|121,122]" attr[123,128|130,273|129,130|273,274]" attr[275,276|278,364|277,278|364,365]" open[97,368|98,102|366,367]/ text[368,371] attr[374,376|378,380|377,378|380,381]" attr[382,387|389,400|388,389|400,401]" open[371,402|372,373] text[402,405] attr[411,413|415,417|414,415|417,418]" attr[419,420|422,508|421,422|508,509]" open[405,512|406,410|510,511]/ text[512,515] attr[521,523|525,527|524,525|527,528]" attr[529,534|536,547|535,536|547,548]" attr[549,550|552,638|551,552|638,639]" open[515,642|516,520|640,641]/ text[642,645] attr[648,650|652,654|651,652|654,655]" attr[656,661|663,674|662,663|674,675]" open[645,676|646,647] text[676,680] attr[686,688|690,692|689,690|692,693]" attr[694,695|697,783|696,697|783,784]" open[680,787|681,685|785,786]/ text[787,790] close[790,794|792,793] text[794,796] close[796,800|798,799] text[800,803] attr[806,808|810,812|809,810|812,813]" attr[814,819|821,849|820,821|849,850]" open[803,851|804,805] text[851,854] attr[860,862|864,866|863,864|866,867]" attr[868,873|875,886|874,875|886,887]" attr[888,889|891,977|890,891|977,978]" open[854,981|855,859|979,980]/ text[981,983] close[983,987|985,986] text[987,988] close[988,994|990,993] text[994,995] end=995
```

## parses: tree

```
Document[0,995]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,994] name="svg" name[56,59] content[95,988] startTag[55,95] endTag[988,994]
    attributes: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    childNodes[0]: Text[95,97] value="\n "
    childNodes[1]: Element[97,368] name="path" selfClosing name[98,102] content[368,368] startTag[97,368]
      attributes[0]: Attribute[103,109] name="id" value="p" name[103,105] value[107,108]
      attributes[1]: Attribute[110,122] name="fill" value="black" name[110,114] value[116,121]
      attributes[2]: Attribute[123,274] name="style" value="stroke: none; stroke-width: 1px; stroke-linecap: butt; stroke-dasharray: none; stroke-dashoffset: 2; stroke-linejoin: miter; stroke-opacity: 1;" name[123,128] value[130,273]
      attributes[3]: Attribute[275,365] name="d" value="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z" name[275,276] value[278,364]
    childNodes[2]: Text[368,371] value="\n\n "
    childNodes[3]: Element[371,800] name="g" name[372,373] content[402,796] startTag[371,402] endTag[796,800]
      attributes[0]: Attribute[374,381] name="id" value="g1" name[374,376] value[378,380]
      attributes[1]: Attribute[382,401] name="style" value="stroke:#000" name[382,387] value[389,400]
      childNodes[0]: Text[402,405] value="\n  "
      childNodes[1]: Element[405,512] name="path" selfClosing name[406,410] content[512,512] startTag[405,512]
        attributes[0]: Attribute[411,418] name="id" value="p0" name[411,413] value[415,417]
        attributes[1]: Attribute[419,509] name="d" value="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z" name[419,420] value[422,508]
      childNodes[2]: Text[512,515] value="\n  "
      childNodes[3]: Element[515,642] name="path" selfClosing name[516,520] content[642,642] startTag[515,642]
        attributes[0]: Attribute[521,528] name="id" value="p1" name[521,523] value[525,527]
        attributes[1]: Attribute[529,548] name="style" value="stroke:none" name[529,534] value[536,547]
        attributes[2]: Attribute[549,639] name="d" value="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z" name[549,550] value[552,638]
      childNodes[4]: Text[642,645] value="\n  "
      childNodes[5]: Element[645,794] name="g" name[646,647] content[676,790] startTag[645,676] endTag[790,794]
        attributes[0]: Attribute[648,655] name="id" value="g2" name[648,650] value[652,654]
        attributes[1]: Attribute[656,675] name="style" value="stroke:none" name[656,661] value[663,674]
        childNodes[0]: Text[676,680] value="\n   "
        childNodes[1]: Element[680,787] name="path" selfClosing name[681,685] content[787,787] startTag[680,787]
          attributes[0]: Attribute[686,693] name="id" value="p2" name[686,688] value[690,692]
          attributes[1]: Attribute[694,784] name="d" value="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z" name[694,695] value[697,783]
        childNodes[2]: Text[787,790] value="\n  "
      childNodes[6]: Text[794,796] value="\n "
    childNodes[4]: Text[800,803] value="\n\n "
    childNodes[5]: Element[803,987] name="g" name[804,805] content[851,983] startTag[803,851] endTag[983,987]
      attributes[0]: Attribute[806,813] name="id" value="g3" name[806,808] value[810,812]
      attributes[1]: Attribute[814,850] name="style" value="stroke:none;stroke-width:1px" name[814,819] value[821,849]
      childNodes[0]: Text[851,854] value="\n  "
      childNodes[1]: Element[854,981] name="path" selfClosing name[855,859] content[981,981] startTag[854,981]
        attributes[0]: Attribute[860,867] name="id" value="p3" name[860,862] value[864,866]
        attributes[1]: Attribute[868,887] name="style" value="stroke:#000" name[868,873] value[875,886]
        attributes[2]: Attribute[888,978] name="d" value="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z" name[888,889] value[891,977]
      childNodes[2]: Text[981,983] value="\n "
    childNodes[6]: Text[987,988] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg">
 <path
  id="p" fill="black"
  style="stroke: none; stroke-width: 1px; stroke-linecap: butt; stroke-dasharray: none; stroke-dashoffset: 2; stroke-linejoin: miter; stroke-opacity: 1;"
  d="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z"
/>

 <g id="g1" style="stroke:#000">
  <path
  id="p0"
  d="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z"
/>
  <path
  id="p1" style="stroke:none"
  d="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z"
/>
  <g id="g2" style="stroke:none">
   <path
  id="p2"
  d="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z"
/>
  </g>
 </g>

 <g id="g3" style="stroke:none;stroke-width:1px">
  <path
  id="p3" style="stroke:#000"
  d="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z"
/>
 </g>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
 <path id="p" fill="black" style="stroke: none; stroke-width: 1px; stroke-linecap: butt; stroke-dasharray: none; stroke-dashoffset: 2; stroke-linejoin: miter; stroke-opacity: 1;" d="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z"/>

 <g id="g1" style="stroke:#000">
  <path id="p0" d="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z"/>
  <path id="p1" style="stroke:none" d="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z"/>
  <g id="g2" style="stroke:none">
   <path id="p2" d="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z"/>
  </g>
 </g>

 <g id="g3" style="stroke:none;stroke-width:1px">
  <path id="p3" style="stroke:#000" d="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z"/>
 </g>
</svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
 <path id="p" fill="black" style="stroke:none;stroke-width:1;stroke-linecap:butt;stroke-dasharray:none;stroke-dashoffset:2;stroke-linejoin:miter;stroke-opacity:1" d="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z"/>

 <g id="g1" style="stroke:#000">
  <path id="p0" d="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z"/>
  <path id="p1" style="stroke:none" d="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z"/>
  <g id="g2" style="stroke:none">
   <path id="p2" d="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z"/>
  </g>
 </g>

 <g id="g3" style="stroke:none;stroke-width:1">
  <path id="p3" style="stroke:#000" d="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z"/>
 </g>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path id="p" d="M7.7592046 36.982095C7.8831049 40.873696 7.8339808 45.305308 7.8339808 49.436888z" fill="black" style="stroke: none; stroke-width: 1px; stroke-linecap: butt; stroke-dasharray: none; stroke-dashoffset: 2; stroke-linejoin: miter; stroke-opacity: 1;"/><g id="g1" stroke="#000"><path id="p0" d="M7.7592046 36.982095C7.8831049 40.873696 7.8339808 45.305308 7.8339808 49.436888z"/><path id="p1" d="M7.7592046 36.982095C7.8831049 40.873696 7.8339808 45.305308 7.8339808 49.436888z" stroke="none"/><g id="g2" stroke="none"><path id="p2" d="M7.7592046 36.982095C7.8831049 40.873696 7.8339808 45.305308 7.8339808 49.436888z"/></g></g><g id="g3" stroke="none" stroke-width="1"><path id="p3" d="M7.7592046 36.982095C7.8831049 40.873696 7.8339808 45.305308 7.8339808 49.436888z" stroke="#000"/></g></svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg">
 <path id="p" fill="black" style="stroke: none; stroke-width: 1px; stroke-linecap: butt; stroke-dasharray: none; stroke-dashoffset: 2; stroke-linejoin: miter; stroke-opacity: 1;" d="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z" />

 <g id="g1" style="stroke:#000">
  <path id="p0" d="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z" />
  <path id="p1" style="stroke:none" d="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z" />
  <g id="g2" style="stroke:none">
   <path id="p2" d="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z" />
  </g>
 </g>

 <g id="g3" style="stroke:none;stroke-width:1px">
  <path id="p3" style="stroke:#000" d="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z" />
 </g>
</svg>

```
