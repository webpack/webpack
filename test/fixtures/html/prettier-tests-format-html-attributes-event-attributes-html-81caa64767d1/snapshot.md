## tokenizes: tokens

```
attr[8,15|17,31|16,17|31,32]" open[0,33|1,7] text[33,42] close[42,51|44,50] text[51,53] attr[58,65|67,89|66,67|89,90]" attr[91,102|104,123|103,104|123,124]" attr[125,135|137,152|136,137|152,153]" open[53,154|54,57] text[154,162] close[162,168|164,167] text[168,170] attr[175,182|184,205|183,184|205,206]' attr[207,213|215,237|214,215|237,238]" open[170,241|171,174|239,240]/ text[241,243] attr[251,258|260,327|259,260|327,328]" open[243,329|244,250] text[329,338] close[338,347|340,346] text[347,349] attr[354,361|363,421|362,363|421,422]" open[349,423|350,353] text[423,427] close[427,433|429,432] text[433,435] attr[443,450|452,510|451,452|510,511]" open[435,512|436,442] text[512,520] close[520,529|522,528] text[529,531] attr[538,545|547,571|546,547|571,572]" attr[573,579|581,608|580,581|608,609]" open[531,612|532,537|610,611]/ text[612,613] attr[621,629|631,681|630,631|681,682]" open[613,683|614,620] text[683,686] open[686,694|687,693] text[694,702] close[702,711|704,710] text[711,712] close[712,721|714,720] text[721,723] attr[731,738|740,775|739,740|775,776]" open[723,777|724,730] text[777,782] close[782,791|784,790] text[791,793] attr[801,808|810,830|809,810|830,831]" open[793,832|794,800] text[832,837] close[837,846|839,845] text[846,848] attr[856,863|865,893|864,865|893,894]" open[848,895|849,855] text[895,900] close[900,909|902,908] text[909,911] attr[919,926|928,954|927,928|954,955]" open[911,956|912,918] text[956,961] close[961,970|963,969] text[970,972] attr[980,987|989,1030|988,989|1030,1031]" open[972,1032|973,979] text[1032,1037] close[1037,1046|1039,1045] text[1046,1047] end=1047
```

## parses: tree

```
Document[0,1047]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,51] name="button" name[1,7] content[33,42] startTag[0,33] endTag[42,51]
        attributes: Attribute[8,32] name="onclick" value="alert(    '1')" name[8,15] value[17,31]
        childNodes: Text[33,42] value="click me!"
      childNodes[1]: Text[51,53] value="\n\n"
      childNodes[2]: Element[53,168] name="div" name[54,57] content[154,162] startTag[53,154] endTag[162,168]
        attributes[0]: Attribute[58,90] name="onclick" value="handleClick(  event  )" name[58,65] value[67,89]
        attributes[1]: Attribute[91,124] name="onmouseover" value="showTooltip( this )" name[91,102] value[104,123]
        attributes[2]: Attribute[125,153] name="onmouseout" value="hideTooltip(  )" name[125,135] value[137,152]
        childNodes: Text[154,162] value="Hover me"
      childNodes[3]: Text[168,170] value="\n\n"
      childNodes[4]: Element[170,241] name="img" selfClosing name[171,174] content[241,241] startTag[170,241]
        attributes[0]: Attribute[175,206] name="onerror" value="handleError(  this  )" name[175,182] value[184,205]
        attributes[1]: Attribute[207,238] name="onload" value="imageLoaded(  event  )" name[207,213] value[215,237]
      childNodes[5]: Text[241,243] value="\n\n"
      childNodes[6]: Element[243,347] name="button" name[244,250] content[329,338] startTag[243,329] endTag[338,347]
        attributes: Attribute[251,328] name="onclick" value="(event) =>   {  console.log('clicked');  handleClick(  event  );  }" name[251,258] value[260,327]
        childNodes: Text[329,338] value="Modern JS"
      childNodes[7]: Text[347,349] value="\n\n"
      childNodes[8]: Element[349,433] name="div" name[350,353] content[423,427] startTag[349,423] endTag[427,433]
        attributes: Attribute[354,422] name="onclick" value="processData(  { id: 123, name: 'test'  },  [ 1,  2, 3 ]  )" name[354,361] value[363,421]
        childNodes: Text[423,427] value="Data"
      childNodes[9]: Text[433,435] value="\n\n"
      childNodes[10]: Element[435,529] name="button" name[436,442] content[512,520] startTag[435,512] endTag[520,529]
        attributes: Attribute[443,511] name="onclick" value="api.user.get(  123  ).then(  data =>   updateUI( data )  )" name[443,450] value[452,510]
        childNodes: Text[512,520] value="API Call"
      childNodes[11]: Text[529,531] value="\n\n"
      childNodes[12]: Element[531,612] name="input" selfClosing name[532,537] content[612,612] startTag[531,612]
        attributes[0]: Attribute[538,572] name="onfocus" value="highlightField(  this  )" name[538,545] value[547,571]
        attributes[1]: Attribute[573,609] name="onblur" value="validateField( this.value )" name[573,579] value[581,608]
      childNodes[13]: Text[612,613] value="\n"
      childNodes[14]: Element[613,721] name="select" name[614,620] content[683,712] startTag[613,683] endTag[712,721]
        attributes: Attribute[621,682] name="onchange" value="filterResults(  this.value,  this.selectedIndex  )" name[621,629] value[631,681]
        childNodes[0]: Text[683,686] value="\n  "
        childNodes[1]: Element[686,711] name="option" name[687,693] content[694,702] startTag[686,694] endTag[702,711]
          childNodes: Text[694,702] value="Option 1"
        childNodes[2]: Text[711,712] value="\n"
      childNodes[15]: Text[721,723] value="\n\n"
      childNodes[16]: Element[723,791] name="button" name[724,730] content[777,782] startTag[723,777] endTag[782,791]
        attributes: Attribute[731,776] name="onclick" value="\n   alert(1);           alert(2);\n " name[731,738] value[740,775]
        childNodes: Text[777,782] value="Click"
      childNodes[17]: Text[791,793] value="\n\n"
      childNodes[18]: Element[793,846] name="button" name[794,800] content[832,837] startTag[793,832] endTag[837,846]
        attributes: Attribute[801,831] name="onclick" value="\n    return false\n  " name[801,808] value[810,830]
        childNodes: Text[832,837] value="Click"
      childNodes[19]: Text[846,848] value="\n\n"
      childNodes[20]: Element[848,909] name="button" name[849,855] content[895,900] startTag[848,895] endTag[900,909]
        attributes: Attribute[856,894] name="onclick" value="\n  console.log(arguments)\n  " name[856,863] value[865,893]
        childNodes: Text[895,900] value="Click"
      childNodes[21]: Text[909,911] value="\n\n"
      childNodes[22]: Element[911,970] name="button" name[912,918] content[956,961] startTag[911,956] endTag[961,970]
        attributes: Attribute[919,955] name="onclick" value="\n  console.log(onclick)\n  " name[919,926] value[928,954]
        childNodes: Text[956,961] value="Click"
      childNodes[23]: Text[970,972] value="\n\n"
      childNodes[24]: Element[972,1046] name="button" name[973,979] content[1032,1037] startTag[972,1032] endTag[1037,1046]
        attributes: Attribute[980,1031] name="onclick" value="\n  'use strict'\n  console.log(onclick)\n  " name[980,987] value[989,1030]
        childNodes: Text[1032,1037] value="Click"
      childNodes[25]: Text[1046,1047] value="\n"
```

## parses: errors

```
warning[0,33]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<button onclick="alert(    '1')">click me!</button>

<div
  onclick="handleClick(  event  )"
  onmouseover="showTooltip( this )"
  onmouseout="hideTooltip(  )"
  >Hover me</div
>

<img onerror="handleError(  this  )" onload="imageLoaded(  event  )" />

<button
  onclick="(event) =>   {  console.log('clicked');  handleClick(  event  );  }"
  >Modern JS</button
>

<div onclick="processData(  { id: 123, name: 'test'  },  [ 1,  2, 3 ]  )"
  >Data</div
>

<button onclick="api.user.get(  123  ).then(  data =>   updateUI( data )  )"
  >API Call</button
>

<input
  onfocus="highlightField(  this  )"
  onblur="validateField( this.value )"
/>
<select onchange="filterResults(  this.value,  this.selectedIndex  )">
  <option>Option 1</option>
</select>

<button
  onclick="
   alert(1);           alert(2);
 "
  >Click</button
>

<button
  onclick="
    return false
  "
  >Click</button
>

<button
  onclick="
  console.log(arguments)
  "
  >Click</button
>

<button
  onclick="
  console.log(onclick)
  "
  >Click</button
>

<button
  onclick="
  'use strict'
  console.log(onclick)
  "
  >Click</button
>

```

## prints {"mode":"minify"}: code

```
<button onclick="alert(    '1')">click me!</button>

<div onclick="handleClick(  event  )" onmouseover="showTooltip( this )" onmouseout="hideTooltip(  )">Hover me</div>

<img onerror='handleError(  this  )' onload="imageLoaded(  event  )">

<button onclick="(event) =>   {  console.log('clicked');  handleClick(  event  );  }">Modern JS</button>

<div onclick="processData(  { id: 123, name: 'test'  },  [ 1,  2, 3 ]  )">Data</div>

<button onclick="api.user.get(  123  ).then(  data =>   updateUI( data )  )">API Call</button>

<input onfocus="highlightField(  this  )" onblur="validateField( this.value )">
<select onchange="filterResults(  this.value,  this.selectedIndex  )">
  <option>Option 1</option>
</select>

<button onclick="
   alert(1);           alert(2);
 ">Click</button>

<button onclick="
    return false
  ">Click</button>

<button onclick="
  console.log(arguments)
  ">Click</button>

<button onclick="
  console.log(onclick)
  ">Click</button>

<button onclick="
  'use strict'
  console.log(onclick)
  ">Click</button>

```

## prints {"mode":"copy"}: code

```
<button onclick="alert(    '1')">click me!</button>

<div onclick="handleClick(  event  )" onmouseover="showTooltip( this )" onmouseout="hideTooltip(  )">Hover me</div>

<img onerror='handleError(  this  )' onload="imageLoaded(  event  )" />

<button onclick="(event) =>   {  console.log('clicked');  handleClick(  event  );  }">Modern JS</button>

<div onclick="processData(  { id: 123, name: 'test'  },  [ 1,  2, 3 ]  )">Data</div>

<button onclick="api.user.get(  123  ).then(  data =>   updateUI( data )  )">API Call</button>

<input onfocus="highlightField(  this  )" onblur="validateField( this.value )" />
<select onchange="filterResults(  this.value,  this.selectedIndex  )">
  <option>Option 1</option>
</select>

<button onclick="
   alert(1);           alert(2);
 ">Click</button>

<button onclick="
    return false
  ">Click</button>

<button onclick="
  console.log(arguments)
  ">Click</button>

<button onclick="
  console.log(onclick)
  ">Click</button>

<button onclick="
  'use strict'
  console.log(onclick)
  ">Click</button>

```
