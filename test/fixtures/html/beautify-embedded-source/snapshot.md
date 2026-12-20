## tokenizes: tokens

```
open[0,9|1,8] open[9,16|10,15] text[16,81] close[81,89|83,88] open[89,97|90,96] text[97,156] close[156,165|158,164] attr[173,177|179,185|178,179|185,186]" open[165,187|166,172] text[187,245] close[245,254|247,253] attr[262,266|268,287|267,268|287,288]" open[254,289|255,261] text[289,363] close[363,372|365,371] attr[380,385|387,413|386,387|413,414]" attr[415,422|424,458|423,424|458,459]" open[372,460|373,379] text[460,465] open[465,471|466,470] text[471,476] close[476,483|478,482] text[483,489] close[489,498|491,497] close[498,508|500,507] text[508,509] attr[517,521|523,536|522,523|536,537]" open[509,538|510,516] text[538,561] close[561,570|563,569] attr[577,581|583,595|582,583|595,596]" open[570,597|571,576] text[597,615] close[615,623|617,622] text[623,624] open[624,632|625,631] text[632,648] close[648,657|650,656] attr[665,669|671,687|670,671|687,688]" open[657,689|658,664] text[689,700] close[700,709|702,708] text[709,710] open[710,718|711,717] text[718,774] close[774,783|776,782] text[783,784] attr[789,796|798,811|797,798|811,812]" attr[813,818|820,851|819,820|851,852]" open[784,853|785,788] text[853,877] close[877,883|879,882] text[883,884] open[884,889|885,888] open[889,896|890,895] text[896,908] close[908,916|910,915] attr[919,924|926,935|925,926|935,936]" attr[937,944|946,975|945,946|975,976]" open[916,978|917,918|976,977]/ close[978,984|980,983] text[984,985] open[985,990|986,989] comment[990,1012|994,1009|990,994]<!-- attr[1015,1020|1026,1030|1025,1026|1030,1031]" open[1012,1032|1013,1014] text[1032,1046] close[1046,1050|1048,1049] attr[1053,1058|1060,1066|1059,1060|1066,1067]" open[1050,1068|1051,1052] text[1068,1074] close[1074,1078|1076,1077] close[1078,1084|1080,1083] text[1084,1085] attr[1090,1095|1097,1112|1096,1097|1112,1113]" open[1085,1114|1086,1089] close[1114,1120|1116,1119] attr[1125,1130|1132,1161|1131,1132|1161,1162]" open[1120,1163|1121,1124] close[1163,1169|1165,1168] text[1169,1170] open[1170,1178|1171,1177] text[1178,1197] close[1197,1206|1199,1205] text[1206,1207] attr[1215,1219|1221,1239|1220,1221|1239,1240]" open[1207,1241|1208,1214] text[1241,1283] close[1283,1292|1285,1291] text[1292,1293] attr[1301,1305|1307,1323|1306,1307|1323,1324]" open[1293,1325|1294,1300] text[1325,1400] close[1400,1409|1402,1408] text[1409,1410] attr[1418,1425|1427,1472|1426,1427|1472,1473]" open[1410,1474|1411,1417] text[1474,1488] close[1488,1497|1490,1496] text[1497,1498] attr[1506,1513|1515,1549|1514,1515|1549,1550]" open[1498,1551|1499,1505] text[1551,1560] close[1560,1569|1562,1568] text[1569,1570] open[1570,1575|1571,1574] open[1575,1583|1576,1582] text[1583,1656] close[1656,1665|1658,1664] close[1665,1671|1667,1670] text[1671,1672] end=1672
```

## parses: tree

```
Document[0,1672]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,508] name="section" name[1,8] content[9,498] startTag[0,9] endTag[498,508]
        childNodes[0]: Element[9,89] name="style" name[10,15] content[16,81] startTag[9,16] endTag[81,89]
          childNodes: Text[16,81] value=".a{COLOR:RED;margin:0  1px} @media(width>20px){.b{display:block}}"
        childNodes[1]: Element[89,165] name="script" name[90,96] content[97,156] startTag[89,97] endTag[156,165]
          childNodes: Text[97,156] value="const values=[1,2,3];if(values.length){console.log(values)}"
        childNodes[2]: Element[165,254] name="script" name[166,172] content[187,245] startTag[165,187] endTag[245,254]
          attributes: Attribute[173,186] name="type" value="module" name[173,177] value[179,185]
          childNodes: Text[187,245] value="import{value}from\"./value.js\";export const answer={value};"
        childNodes[3]: Element[254,372] name="script" name[255,261] content[289,363] startTag[254,289] endTag[363,372]
          attributes: Attribute[262,288] name="type" value="application/ld+json" name[262,266] value[268,287]
          childNodes: Text[289,363] value="{\"n\":9007199254740993,\"n\":1e+100,\"text\":\"\\u003c/script>\",\"values\":[1,2,3]}"
        childNodes[4]: Element[372,498] name="button" name[373,379] content[460,489] startTag[372,460] endTag[489,498]
          attributes[0]: Attribute[380,414] name="style" value="color: RED; margin: 0  1px" name[380,385] value[387,413]
          attributes[1]: Attribute[415,459] name="onclick" value="if(event){return false}return true" name[415,422] value[424,458]
          childNodes[0]: Text[460,465] value="left "
          childNodes[1]: Element[465,483] name="span" name[466,470] content[471,476] startTag[465,471] endTag[476,483]
            childNodes: Text[471,476] value=" mid "
          childNodes[2]: Text[483,489] value=" right"
      childNodes[1]: Text[508,509] value="\n"
      childNodes[2]: Element[509,570] name="script" name[510,516] content[538,561] startTag[509,538] endTag[561,570]
        attributes: Attribute[517,537] name="type" value="text/template" name[517,521] value[523,536]
        childNodes: Text[538,561] value="{{ value }}  <b>raw</b>"
      childNodes[3]: Element[570,623] name="style" name[571,576] content[597,615] startTag[570,597] endTag[615,623]
        attributes: Attribute[577,596] name="type" value="text/unknown" name[577,581] value[583,595]
        childNodes: Text[597,615] value=".a { COLOR : RED }"
      childNodes[4]: Text[623,624] value="\n"
      childNodes[5]: Element[624,657] name="script" name[625,631] content[632,648] startTag[624,632] endTag[648,657]
        childNodes: Text[632,648] value="const broken = ;"
      childNodes[6]: Element[657,709] name="script" name[658,664] content[689,700] startTag[657,689] endTag[700,709]
        attributes: Attribute[665,688] name="type" value="application/json" name[665,669] value[671,687]
        childNodes: Text[689,700] value="{\"broken\":}"
      childNodes[7]: Text[709,710] value="\n"
      childNodes[8]: Element[710,783] name="script" name[711,717] content[718,774] startTag[710,718] endTag[774,783]
        childNodes: Text[718,774] value="const raw = String.raw`first\n  second`;console.log(raw);"
      childNodes[9]: Text[783,784] value="\n"
      childNodes[10]: Element[784,883] name="div" name[785,788] content[853,877] startTag[784,853] endTag[877,883]
        attributes[0]: Attribute[789,812] name="onclick" value="return 'a  b'" name[789,796] value[798,811]
        attributes[1]: Attribute[813,852] name="style" value="--message: 'a  b'; content: 'x'" name[813,818] value[820,851]
        childNodes: Text[853,877] value="  keep this whitespace  "
      childNodes[11]: Text[883,884] value="\n"
      childNodes[12]: Element[884,984] name="svg" svg name[885,888] content[889,978] startTag[884,889] endTag[978,984]
        childNodes[0]: Element[889,916] name="style" svg name[890,895] content[896,908] startTag[889,896] endTag[908,916]
          childNodes: Text[896,908] value=".a{fill:RED}"
        childNodes[1]: Element[916,978] name="g" svg selfClosing name[917,918] content[978,978] startTag[916,978]
          attributes[0]: Attribute[919,936] name="style" value="fill: RED" name[919,924] value[926,935]
          attributes[1]: Attribute[937,976] name="onclick" value="return event && false" name[937,944] value[946,975]
      childNodes[13]: Text[984,985] value="\n"
      childNodes[14]: Element[985,1084] name="div" name[986,989] content[990,1078] startTag[985,990] endTag[1078,1084]
        childNodes[0]: Comment[990,1012] value=" format-ignore "
        childNodes[1]: Element[1012,1050] name="p" name[1013,1014] content[1032,1046] startTag[1012,1032] endTag[1046,1050]
          attributes: Attribute[1015,1031] name="title" value="kept" name[1015,1020] value[1026,1030]
          childNodes: Text[1032,1046] value="  keep  this  "
        childNodes[2]: Element[1050,1078] name="p" name[1051,1052] content[1068,1074] startTag[1050,1068] endTag[1074,1078]
          attributes: Attribute[1053,1067] name="title" value="format" name[1053,1058] value[1060,1066]
          childNodes: Text[1068,1074] value=" next "
      childNodes[15]: Text[1084,1085] value="\n"
      childNodes[16]: Element[1085,1120] name="div" name[1086,1089] content[1114,1114] startTag[1085,1114] endTag[1114,1120]
        attributes: Attribute[1090,1113] name="style" value="{{ ...styles }}" name[1090,1095] value[1097,1112]
      childNodes[17]: Element[1120,1169] name="div" name[1121,1124] content[1163,1163] startTag[1120,1163] endTag[1163,1169]
        attributes: Attribute[1125,1162] name="style" value="color: red; {{ otherStyles }}" name[1125,1130] value[1132,1161]
      childNodes[18]: Text[1169,1170] value="\n"
      childNodes[19]: Element[1170,1206] name="script" name[1171,1177] content[1178,1197] startTag[1170,1178] endTag[1197,1206]
        childNodes: Text[1178,1197] value="\n<!--\nalert(1)\n-->\n"
      childNodes[20]: Text[1206,1207] value="\n"
      childNodes[21]: Element[1207,1292] name="script" name[1208,1214] content[1241,1283] startTag[1207,1241] endTag[1283,1292]
        attributes: Attribute[1215,1240] name="type" value="systemjs-importmap" name[1215,1219] value[1221,1239]
        childNodes: Text[1241,1283] value="{ \"key\": 9007199254740993, \"key\": 1e+100 }"
      childNodes[22]: Text[1292,1293] value="\n"
      childNodes[23]: Element[1293,1409] name="script" name[1294,1300] content[1325,1400] startTag[1293,1325] endTag[1400,1409]
        attributes: Attribute[1301,1324] name="type" value="speculationrules" name[1301,1305] value[1307,1323]
        childNodes: Text[1325,1400] value="\n{\n  \"prerender\": [{ \"source\": \"list\", \"urls\": [\"https://a.test/foo\"] }]\n}\n"
      childNodes[24]: Text[1409,1410] value="\n"
      childNodes[25]: Element[1410,1497] name="button" name[1411,1417] content[1474,1488] startTag[1410,1474] endTag[1488,1497]
        attributes: Attribute[1418,1473] name="onclick" value="[foo, bar].forEach(fn => void fn()); alert(1)" name[1418,1425] value[1427,1472]
        childNodes: Text[1474,1488] value="  keep  this  "
      childNodes[26]: Text[1497,1498] value="\n"
      childNodes[27]: Element[1498,1569] name="button" name[1499,1505] content[1551,1560] startTag[1498,1551] endTag[1560,1569]
        attributes: Attribute[1506,1550] name="onclick" value="'use strict'; console.log(onclick)" name[1506,1513] value[1515,1549]
        childNodes: Text[1551,1560] value="directive"
      childNodes[28]: Text[1569,1570] value="\n"
      childNodes[29]: Element[1570,1671] name="svg" svg name[1571,1574] content[1575,1665] startTag[1570,1575] endTag[1665,1671]
        childNodes: Element[1575,1665] name="script" svg name[1576,1582] content[1583,1656] startTag[1575,1583] endTag[1656,1665]
          childNodes: Text[1583,1656] value="const compare = () => 1 < 2 && 3 > 2; const end = \"]]>\";"
      childNodes[30]: Text[1671,1672] value="\n"
```

## parses: errors

```
warning[0,9]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<section
  ><style
    >.a{COLOR:RED;margin:0  1px} @media(width>20px){.b{display:block}}</style
  ><script>const values=[1,2,3];if(values.length){console.log(values)}</script
  ><script type="module"
    >import{value}from"./value.js";export const answer={value};</script
  ><script type="application/ld+json"
    >{"n":9007199254740993,"n":1e+100,"text":"\u003c/script>","values":[1,2,3]}</script
  ><button
    style="color: RED; margin: 0  1px"
    onclick="if(event){return false}return true"
    >left <span> mid </span> right</button
  ></section
>
<script type="text/template">{{ value }}  <b>raw</b></script><style
  type="text/unknown"
  >.a { COLOR : RED }</style
>
<script>const broken = ;</script><script type="application/json"
  >{"broken":}</script
>
<script>const raw = String.raw`first
  second`;console.log(raw);</script>
<div
  onclick="return 'a  b'"
  style="--message: 'a  b'; content: 'x'"
>  keep this whitespace  </div>
<svg
  ><style>.a{fill:RED}</style
  ><g style="fill: RED" onclick="return event &amp;&amp; false" /></svg
>
<div
  ><!-- format-ignore --><P title  =  "kept">  keep  this  </P><p
    title="format"
  > next </p></div
>
<div style="{{ ...styles }}"></div><div
  style="color: red; {{ otherStyles }}"
></div>
<script>
<!--
alert(1)
-->
</script>
<script type="systemjs-importmap"
  >{ "key": 9007199254740993, "key": 1e+100 }</script
>
<script type="speculationrules">
{
  "prerender": [{ "source": "list", "urls": ["https://a.test/foo"] }]
}
</script>
<button
  onclick="[foo, bar].forEach(fn => void fn()); alert(1)"
>  keep  this  </button>
<button onclick="'use strict'; console.log(onclick)">directive</button>
<svg
  ><script
    >const compare = () => 1 &lt; 2 &amp;&amp; 3 &gt; 2; const end = "]]&gt;";</script
  ></svg
>

```

## prints {"mode":"minify"}: code

```
<section><style>.a{COLOR:RED;margin:0  1px} @media(width>20px){.b{display:block}}</style><script>const values=[1,2,3];if(values.length){console.log(values)}</script><script type=module>import{value}from"./value.js";export const answer={value};</script><script type=application/ld+json>{"n":9007199254740993,"n":1e+100,"text":"\u003c/script>","values":[1,2,3]}</script><button style="color: RED; margin: 0  1px" onclick="if(event){return false}return true">left <span> mid </span> right</button></section>
<script type=text/template>{{ value }}  <b>raw</b></script><style type=text/unknown>.a { COLOR : RED }</style>
<script>const broken = ;</script><script type=application/json>{"broken":}</script>
<script>const raw = String.raw`first
  second`;console.log(raw);</script>
<div onclick="return 'a  b'" style="--message: 'a  b'; content: 'x'">  keep this whitespace  </div>
<svg><style>.a{fill:RED}</style><g style="fill: RED" onclick="return event && false"/></svg>
<div><p title=kept>  keep  this  <p title=format> next </div>
<div style="{{ ...styles }}"></div><div style="color: red; {{ otherStyles }}"></div>
<script>
<!--
alert(1)
-->
</script>
<script type=systemjs-importmap>{ "key": 9007199254740993, "key": 1e+100 }</script>
<script type=speculationrules>
{
  "prerender": [{ "source": "list", "urls": ["https://a.test/foo"] }]
}
</script>
<button onclick="[foo, bar].forEach(fn => void fn()); alert(1)">  keep  this  </button>
<button onclick="'use strict'; console.log(onclick)">directive</button>
<svg><script>const compare = () => 1 < 2 && 3 > 2; const end = "]]>";</script></svg>

```

## prints {"mode":"beautify","printWidth":40,"renderEmbeddedSource":"builtin","check":{"fixture":"stable"}}: code

```
<section><style>
    .a {
      color: red;
      margin: 0 1px;
    }
    @media (width>20px) {
      .b {
        display: block;
      }
    }
  </style><script>
    const values = [1, 2, 3];
    if (values.length) {
      console.log(values);
    }
  </script><script type="module">
    import { value } from "./value.js";
    export const answer = { value };
  </script><script type="application/ld+json">
    {
      "n": 9007199254740993,
      "n": 1e+100,
      "text": "\u003c/script>",
      "values": [1, 2, 3]
    }
  </script><button
    style="color: red; margin: 0 1px" onclick="
      if (event) {
        return false;
      }
      return true;
    ">left <span> mid </span> right</button></section>
<script type="text/template"
  >{{ value }}  <b>raw</b></script
><style type="text/unknown"
  >.a { COLOR : RED }</style
>
<script>const broken = ;</script><script
  type="application/json"
  >{"broken":}</script
>
<script>
  const raw = String.raw`first
  second`;
  console.log(raw);
</script>
<div
  onclick="return 'a  b';"
  style="--message: 'a  b'; content: &quot;x&quot;"
>  keep this whitespace  </div>
<svg><style>
    .a {
      fill: red;
    }
  </style><g style="fill: red" onclick="return event && false;" /></svg>
<div
  ><!-- format-ignore --><P title  =  "kept">  keep  this  </P><p
    title="format"
  > next </p></div
>
<div style="{{ ...styles }}"></div><div
  style="color: red; {{ otherStyles }}"
></div>
<script>
  <!--
  alert(1);
  -->
</script>
<script type="systemjs-importmap">
  {
    "key": 9007199254740993,
    "key": 1e+100
  }
</script>
<script type="speculationrules">
  {
    "prerender": [
      {
        "source": "list",
        "urls": ["https://a.test/foo"]
      }
    ]
  }
</script>
<button
  onclick="
    [foo, bar].forEach(
      (fn) => void fn(),
    );
    alert(1);
  "
>  keep  this  </button>
<button
  onclick="
    &quot;use strict&quot;;
    console.log(onclick);
  "
  >directive</button
>
<svg><script>
    const compare = () => 1 &lt; 2 &amp;&amp;
      3 > 2;
    const end = "]]&gt;";
  </script></svg>

```

## prints {"mode":"beautify","printWidth":40,"renderEmbeddedSource":"builtin","check":{"fixture":"stable"}}: check

```
{"stable":true}
```

## prints {"mode":"beautify","printWidth":80,"tabWidth":4,"renderEmbeddedSource":"builtin","check":{"fixture":"stable"}}: code

```
<section><style>
        .a {
            color: red;
            margin: 0 1px;
        }
        @media (width>20px) {
            .b {
                display: block;
            }
        }
    </style><script>
        const values = [1, 2, 3];
        if (values.length) {
            console.log(values);
        }
    </script><script type="module">
        import { value } from "./value.js";
        export const answer = { value };
    </script><script type="application/ld+json">
        {
            "n": 9007199254740993,
            "n": 1e+100,
            "text": "\u003c/script>",
            "values": [1, 2, 3]
        }
    </script><button
        style="color: red; margin: 0 1px" onclick="
            if (event) {
                return false;
            }
            return true;
        ">left <span> mid </span> right</button></section>
<script type="text/template">{{ value }}  <b>raw</b></script><style
    type="text/unknown"
    >.a { COLOR : RED }</style
>
<script>const broken = ;</script><script type="application/json"
    >{"broken":}</script
>
<script>
    const raw = String.raw`first
  second`;
    console.log(raw);
</script>
<div
    onclick="return 'a  b';"
    style="--message: 'a  b'; content: &quot;x&quot;"
>  keep this whitespace  </div>
<svg><style>
        .a {
            fill: red;
        }
    </style><g style="fill: red" onclick="return event && false;" /></svg>
<div
    ><!-- format-ignore --><P title  =  "kept">  keep  this  </P><p
        title="format"
    > next </p></div
>
<div style="{{ ...styles }}"></div><div
    style="color: red; {{ otherStyles }}"
></div>
<script>
    <!--
    alert(1);
    -->
</script>
<script type="systemjs-importmap">
    { "key": 9007199254740993, "key": 1e+100 }
</script>
<script type="speculationrules">
    {
        "prerender": [{ "source": "list", "urls": ["https://a.test/foo"] }]
    }
</script>
<button
    onclick="
        [foo, bar].forEach((fn) => void fn());
        alert(1);
    "
>  keep  this  </button>
<button
    onclick="
        &quot;use strict&quot;;
        console.log(onclick);
    "
    >directive</button
>
<svg><script>
        const compare = () => 1 &lt; 2 &amp;&amp; 3 > 2;
        const end = "]]&gt;";
    </script></svg>

```

## prints {"mode":"beautify","printWidth":80,"tabWidth":4,"renderEmbeddedSource":"builtin","check":{"fixture":"stable"}}: check

```
{"stable":true}
```

## prints {"print":"processAsync","mode":"beautify","printWidth":40,"renderEmbeddedSource":{"name":"builtin","async":true}}: code

```
<section><style>
    .a {
      color: red;
      margin: 0 1px;
    }
    @media (width>20px) {
      .b {
        display: block;
      }
    }
  </style><script>
    const values = [1, 2, 3];
    if (values.length) {
      console.log(values);
    }
  </script><script type="module">
    import { value } from "./value.js";
    export const answer = { value };
  </script><script type="application/ld+json">
    {
      "n": 9007199254740993,
      "n": 1e+100,
      "text": "\u003c/script>",
      "values": [1, 2, 3]
    }
  </script><button
    style="color: red; margin: 0 1px" onclick="
      if (event) {
        return false;
      }
      return true;
    ">left <span> mid </span> right</button></section>
<script type="text/template"
  >{{ value }}  <b>raw</b></script
><style type="text/unknown"
  >.a { COLOR : RED }</style
>
<script>const broken = ;</script><script
  type="application/json"
  >{"broken":}</script
>
<script>
  const raw = String.raw`first
  second`;
  console.log(raw);
</script>
<div
  onclick="return 'a  b';"
  style="--message: 'a  b'; content: &quot;x&quot;"
>  keep this whitespace  </div>
<svg><style>
    .a {
      fill: red;
    }
  </style><g style="fill: red" onclick="return event && false;" /></svg>
<div
  ><!-- format-ignore --><P title  =  "kept">  keep  this  </P><p
    title="format"
  > next </p></div
>
<div style="{{ ...styles }}"></div><div
  style="color: red; {{ otherStyles }}"
></div>
<script>
  <!--
  alert(1);
  -->
</script>
<script type="systemjs-importmap">
  {
    "key": 9007199254740993,
    "key": 1e+100
  }
</script>
<script type="speculationrules">
  {
    "prerender": [
      {
        "source": "list",
        "urls": ["https://a.test/foo"]
      }
    ]
  }
</script>
<button
  onclick="
    [foo, bar].forEach(
      (fn) => void fn(),
    );
    alert(1);
  "
>  keep  this  </button>
<button
  onclick="
    &quot;use strict&quot;;
    console.log(onclick);
  "
  >directive</button
>
<svg><script>
    const compare = () => 1 &lt; 2 &amp;&amp;
      3 > 2;
    const end = "]]&gt;";
  </script></svg>

```

## prints {"print":"processAsync","mode":"beautify","printWidth":80,"tabWidth":4,"renderEmbeddedSource":{"name":"builtin","async":true}}: code

```
<section><style>
        .a {
            color: red;
            margin: 0 1px;
        }
        @media (width>20px) {
            .b {
                display: block;
            }
        }
    </style><script>
        const values = [1, 2, 3];
        if (values.length) {
            console.log(values);
        }
    </script><script type="module">
        import { value } from "./value.js";
        export const answer = { value };
    </script><script type="application/ld+json">
        {
            "n": 9007199254740993,
            "n": 1e+100,
            "text": "\u003c/script>",
            "values": [1, 2, 3]
        }
    </script><button
        style="color: red; margin: 0 1px" onclick="
            if (event) {
                return false;
            }
            return true;
        ">left <span> mid </span> right</button></section>
<script type="text/template">{{ value }}  <b>raw</b></script><style
    type="text/unknown"
    >.a { COLOR : RED }</style
>
<script>const broken = ;</script><script type="application/json"
    >{"broken":}</script
>
<script>
    const raw = String.raw`first
  second`;
    console.log(raw);
</script>
<div
    onclick="return 'a  b';"
    style="--message: 'a  b'; content: &quot;x&quot;"
>  keep this whitespace  </div>
<svg><style>
        .a {
            fill: red;
        }
    </style><g style="fill: red" onclick="return event && false;" /></svg>
<div
    ><!-- format-ignore --><P title  =  "kept">  keep  this  </P><p
        title="format"
    > next </p></div
>
<div style="{{ ...styles }}"></div><div
    style="color: red; {{ otherStyles }}"
></div>
<script>
    <!--
    alert(1);
    -->
</script>
<script type="systemjs-importmap">
    { "key": 9007199254740993, "key": 1e+100 }
</script>
<script type="speculationrules">
    {
        "prerender": [{ "source": "list", "urls": ["https://a.test/foo"] }]
    }
</script>
<button
    onclick="
        [foo, bar].forEach((fn) => void fn());
        alert(1);
    "
>  keep  this  </button>
<button
    onclick="
        &quot;use strict&quot;;
        console.log(onclick);
    "
    >directive</button
>
<svg><script>
        const compare = () => 1 &lt; 2 &amp;&amp; 3 > 2;
        const end = "]]&gt;";
    </script></svg>

```

## prints {"mode":"beautify","printWidth":40,"renderEmbeddedSource":"decline"}: code

```
<section
  ><style
    >.a{COLOR:RED;margin:0  1px} @media(width>20px){.b{display:block}}</style
  ><script
    >const values=[1,2,3];if(values.length){console.log(values)}</script
  ><script type="module"
    >import{value}from"./value.js";export const answer={value};</script
  ><script type="application/ld+json"
    >{"n":9007199254740993,"n":1e+100,"text":"\u003c/script>","values":[1,2,3]}</script
  ><button
    style="color: RED; margin: 0  1px"
    onclick="if(event){return false}return true"
    >left <span> mid </span> right</button
  ></section
>
<script type="text/template"
  >{{ value }}  <b>raw</b></script
><style type="text/unknown"
  >.a { COLOR : RED }</style
>
<script>const broken = ;</script><script
  type="application/json"
  >{"broken":}</script
>
<script>const raw = String.raw`first
  second`;console.log(raw);</script>
<div
  onclick="return 'a  b'"
  style="--message: 'a  b'; content: 'x'"
>  keep this whitespace  </div>
<svg
  ><style>.a{fill:RED}</style
  ><g
    style="fill: RED"
    onclick="return event &amp;&amp; false"
  /></svg
>
<div
  ><!-- format-ignore --><P title  =  "kept">  keep  this  </P><p
    title="format"
  > next </p></div
>
<div style="{{ ...styles }}"></div><div
  style="color: red; {{ otherStyles }}"
></div>
<script>
<!--
alert(1)
-->
</script>
<script type="systemjs-importmap"
  >{ "key": 9007199254740993, "key": 1e+100 }</script
>
<script type="speculationrules">
{
  "prerender": [{ "source": "list", "urls": ["https://a.test/foo"] }]
}
</script>
<button
  onclick="[foo, bar].forEach(fn => void fn()); alert(1)"
>  keep  this  </button>
<button
  onclick="'use strict'; console.log(onclick)"
  >directive</button
>
<svg
  ><script
    >const compare = () => 1 &lt; 2 &amp;&amp; 3 &gt; 2; const end = "]]&gt;";</script
  ></svg
>

```

## prints {"print":"processAsync","mode":"beautify","printWidth":40,"renderEmbeddedSource":{"name":"decline","async":true}}: code

```
<section
  ><style
    >.a{COLOR:RED;margin:0  1px} @media(width>20px){.b{display:block}}</style
  ><script
    >const values=[1,2,3];if(values.length){console.log(values)}</script
  ><script type="module"
    >import{value}from"./value.js";export const answer={value};</script
  ><script type="application/ld+json"
    >{"n":9007199254740993,"n":1e+100,"text":"\u003c/script>","values":[1,2,3]}</script
  ><button
    style="color: RED; margin: 0  1px"
    onclick="if(event){return false}return true"
    >left <span> mid </span> right</button
  ></section
>
<script type="text/template"
  >{{ value }}  <b>raw</b></script
><style type="text/unknown"
  >.a { COLOR : RED }</style
>
<script>const broken = ;</script><script
  type="application/json"
  >{"broken":}</script
>
<script>const raw = String.raw`first
  second`;console.log(raw);</script>
<div
  onclick="return 'a  b'"
  style="--message: 'a  b'; content: 'x'"
>  keep this whitespace  </div>
<svg
  ><style>.a{fill:RED}</style
  ><g
    style="fill: RED"
    onclick="return event &amp;&amp; false"
  /></svg
>
<div
  ><!-- format-ignore --><P title  =  "kept">  keep  this  </P><p
    title="format"
  > next </p></div
>
<div style="{{ ...styles }}"></div><div
  style="color: red; {{ otherStyles }}"
></div>
<script>
<!--
alert(1)
-->
</script>
<script type="systemjs-importmap"
  >{ "key": 9007199254740993, "key": 1e+100 }</script
>
<script type="speculationrules">
{
  "prerender": [{ "source": "list", "urls": ["https://a.test/foo"] }]
}
</script>
<button
  onclick="[foo, bar].forEach(fn => void fn()); alert(1)"
>  keep  this  </button>
<button
  onclick="'use strict'; console.log(onclick)"
  >directive</button
>
<svg
  ><script
    >const compare = () => 1 &lt; 2 &amp;&amp; 3 &gt; 2; const end = "]]&gt;";</script
  ></svg
>

```

## prints {"mode":"beautify","printWidth":40,"renderEmbeddedSource":"offers"}: code

```
<section
  ><style
    >.a{COLOR:RED;margin:0  1px} @media(width>20px){.b{display:block}}</style
  ><script
    >const values=[1,2,3];if(values.length){console.log(values)}</script
  ><script type="module"
    >import{value}from"./value.js";export const answer={value};</script
  ><script type="application/ld+json"
    >{"n":9007199254740993,"n":1e+100,"text":"\u003c/script>","values":[1,2,3]}</script
  ><button
    style="color: RED; margin: 0  1px"
    onclick="if(event){return false}return true"
    >left <span> mid </span> right</button
  ></section
>
<script type="text/template"
  >{{ value }}  <b>raw</b></script
><style type="text/unknown"
  >.a { COLOR : RED }</style
>
<script>const broken = ;</script><script
  type="application/json"
  >{"broken":}</script
>
<script>const raw = String.raw`first
  second`;console.log(raw);</script>
<div
  onclick="return 'a  b'"
  style="--message: 'a  b'; content: 'x'"
>  keep this whitespace  </div>
<svg
  ><style>.a{fill:RED}</style
  ><g
    style="fill: RED"
    onclick="return event &amp;&amp; false"
  /></svg
>
<div
  ><!-- format-ignore --><P title  =  "kept">  keep  this  </P><p
    title="format"
  > next </p></div
>
<div style="{{ ...styles }}"></div><div
  style="color: red; {{ otherStyles }}"
></div>
<script>
<!--
alert(1)
-->
</script>
<script type="systemjs-importmap"
  >{ "key": 9007199254740993, "key": 1e+100 }</script
>
<script type="speculationrules">
{
  "prerender": [{ "source": "list", "urls": ["https://a.test/foo"] }]
}
</script>
<button
  onclick="[foo, bar].forEach(fn => void fn()); alert(1)"
>  keep  this  </button>
<button
  onclick="'use strict'; console.log(onclick)"
  >directive</button
>
<svg
  ><script
    >const compare = () => 1 &lt; 2 &amp;&amp; 3 &gt; 2; const end = "]]&gt;";</script
  ></svg
>

```

## prints {"mode":"beautify","printWidth":40,"renderEmbeddedSource":"offers"}: offers

```
css/embedded-stylesheet:".a{COLOR:RED;margin:0  1px} @media(width>20px){.b{display:block}}" javascript/script:"const values=[1,2,3];if(values.length){console.log(values)}" javascript/module:"import{value}from\"./value.js\";export const answer={value};" json:"{\"n\":9007199254740993,\"n\":1e+100,\"text\":\"\\u003c/script>\",\"values\":[1,2,3]}" css/block-contents:"color: RED; margin: 0  1px" javascript/event-handler:"if(event){return false}return true" javascript/script:"const broken = ;" json:"{\"broken\":}" javascript/script:"const raw = String.raw`first\n  second`;console.log(raw);" javascript/event-handler:"return 'a  b'" css/block-contents:"--message: 'a  b'; content: 'x'" css/embedded-stylesheet:".a{fill:RED}" css/block-contents:"fill: RED" javascript/event-handler:"return event && false" javascript/script:"\n<!--\nalert(1)\n-->\n" json:"{ \"key\": 9007199254740993, \"key\": 1e+100 }" json:"\n{\n  \"prerender\": [{ \"source\": \"list\", \"urls\": [\"https://a.test/foo\"] }]\n}\n" javascript/event-handler:"[foo, bar].forEach(fn => void fn()); alert(1)" javascript/event-handler:"'use strict'; console.log(onclick)" javascript/script:"const compare = () => 1 < 2 && 3 > 2; const end = \"]]>\";"
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin","check":{"fixture":"reuse"}}: code

```
<section><style>.a{color:red;margin:0 1px}@media (width>20px){.b{display:block}}</style><script>const values=[1,2,3];if(values.length){console.log(values)}</script><script type=module>import{value}from"./value.js";export const answer={value};</script><script type=application/ld+json>{"n":9007199254740993,"n":1e+100,"text":"\u003c/script>","values":[1,2,3]}</script><button style="color:red;margin:0 1px" onclick="if(event){return false}return true">left <span> mid </span> right</button></section>
<script type=text/template>{{ value }}  <b>raw</b></script><style type=text/unknown>.a { COLOR : RED }</style>
<script>const broken = ;</script><script type=application/json>{"broken":}</script>
<script>const raw = String.raw`first
  second`;console.log(raw);</script>
<div onclick="return 'a  b'" style='--message:&#39;a  b&#39;;content:"x"'>  keep this whitespace  </div>
<svg><style>.a{fill:red}</style><g style=fill:red onclick="return event && false"/></svg>
<div><p title=kept>  keep  this  <p title=format> next </div>
<div style="{{...styles}}"></div><div style="color:red;{{otherStyles}}"></div>
<script>
<!--
alert(1)
-->
</script>
<script type=systemjs-importmap>{"key":9007199254740993,"key":1e+100}</script>
<script type=speculationrules>{"prerender":[{"source":"list","urls":["https://a.test/foo"]}]}</script>
<button onclick="[foo, bar].forEach(fn => void fn()); alert(1)">  keep  this  </button>
<button onclick="'use strict'; console.log(onclick)">directive</button>
<svg><script>const compare = () => 1 < 2 && 3 > 2; const end = "]]>";</script></svg>

```

## prints {"mode":"minify","renderEmbeddedSource":"builtin","check":{"fixture":"reuse"}}: check

```
{"legacy":"color:red;margin:0 1px","beautify":"color: red;\nmargin: 0 1px;","minifyAgain":"color:red;margin:0 1px","beautifyAgain":"color: red; margin: 0 1px"}
```

## prints {"mode":"copy"}: code

```
<section><style>.a{COLOR:RED;margin:0  1px} @media(width>20px){.b{display:block}}</style><script>const values=[1,2,3];if(values.length){console.log(values)}</script><script type="module">import{value}from"./value.js";export const answer={value};</script><script type="application/ld+json">{"n":9007199254740993,"n":1e+100,"text":"\u003c/script>","values":[1,2,3]}</script><button style="color: RED; margin: 0  1px" onclick="if(event){return false}return true">left <span> mid </span> right</button></section>
<script type="text/template">{{ value }}  <b>raw</b></script><style type="text/unknown">.a { COLOR : RED }</style>
<script>const broken = ;</script><script type="application/json">{"broken":}</script>
<script>const raw = String.raw`first
  second`;console.log(raw);</script>
<div onclick="return 'a  b'" style="--message: 'a  b'; content: 'x'">  keep this whitespace  </div>
<svg><style>.a{fill:RED}</style><g style="fill: RED" onclick="return event &amp;&amp; false"/></svg>
<div><!-- format-ignore --><P title  =  "kept">  keep  this  </P><p title="format"> next </p></div>
<div style="{{ ...styles }}"></div><div style="color: red; {{ otherStyles }}"></div>
<script>
<!--
alert(1)
-->
</script>
<script type="systemjs-importmap">{ "key": 9007199254740993, "key": 1e+100 }</script>
<script type="speculationrules">
{
  "prerender": [{ "source": "list", "urls": ["https://a.test/foo"] }]
}
</script>
<button onclick="[foo, bar].forEach(fn => void fn()); alert(1)">  keep  this  </button>
<button onclick="'use strict'; console.log(onclick)">directive</button>
<svg><script>const compare = () => 1 &lt; 2 &amp;&amp; 3 &gt; 2; const end = "]]&gt;";</script></svg>

```
