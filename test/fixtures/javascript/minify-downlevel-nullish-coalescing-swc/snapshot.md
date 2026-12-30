## tokenizes: tokens

```
comment[0,79|2,79|0,2]// var[80,83] name[84,87] =[88,89] [[90,91] ][91,92] ;[92,93] var[94,97] name[98,102] =[103,104] function[105,113] name[114,118] ([118,119] name[119,124] )[124,125] {[126,127] name[132,135] .[135,136] name[136,140] ([140,141] name[141,146] )[146,147] ;[147,148] return[153,159] name[160,165] ;[165,166] }[167,168] ;[168,169] var[170,173] name[174,178] =[179,180] function[181,189] name[190,194] ([194,195] name[195,200] )[200,201] {[202,203] if[208,210] ([211,212] name[212,217] ==/!=/===/!==[218,221] null[222,226] &&[227,229] name[230,235] ==/!=/===/!==[236,239] void[240,244] num[245,246] ?[247,248] name[249,254] :[255,256] false[257,262] )[262,263] return[264,270] string[271,276|272,275]="set" ;[276,277] return[282,288] name[289,294] ==/!=/===/!==[295,298] null[299,303] &&[304,306] name[307,312] ==/!=/===/!==[313,316] void[317,321] num[322,323] ?[324,325] name[326,331] :[332,333] name[334,338] ([338,339] string[339,348|340,347]="default" )[348,349] ;[349,350] }[351,352] ;[352,353] for[354,357] ([357,358] var[358,361] name[362,364] =[365,366] num[367,368] ,[368,369] name[370,375] =[376,377] [[378,379] num[384,385] ,[385,386] string[391,393|392,392]="" ,[393,394] false[399,404] ,[404,405] null[410,414] ,[414,415] name[420,429] ,[429,430] string[435,438|436,437]="x" ][439,440] ;[440,441] name[442,444] </>/<=/>=[445,446] name[447,452] .[452,453] name[453,459] ;[459,460] name[461,463] ++/--[463,465] )[465,466] {[466,467] var[472,475] name[476,481] =[482,483] name[484,489] [[489,490] name[490,492] ][492,493] ;[493,494] var[499,502] name[503,507] ,[507,508] name[509,514] ,[514,515] name[516,521] ;[521,522] var[527,530] name[531,532] =[533,534] {[535,536] name[545,546] :[546,547] name[548,553] }[558,559] .[559,560] name[560,561] ;[561,562] name[567,574] .[574,575] name[575,578] ([578,579] name[579,583] ([583,584] name[584,589] )[589,590] ,[590,591] name[592,597] ==/!=/===/!==[598,601] null[602,606] &&[607,609] name[610,615] ==/!=/===/!==[616,619] void[620,624] num[625,626] ?[627,628] name[629,634] :[635,636] string[637,640|638,639]="d" ,[640,641] ([642,643] name[643,648] ==/!=/===/!==[649,652] null[653,657] &&[658,660] name[661,666] ==/!=/===/!==[667,670] void[671,675] num[676,677] ?[678,679] name[680,685] :[686,687] null[688,692] )[692,693] ==/!=/===/!==[694,697] null[698,702] ,[702,703] !/~[704,705] ([705,706] name[706,711] ==/!=/===/!==[712,715] null[716,720] &&[721,723] name[724,729] ==/!=/===/!==[730,733] void[734,738] num[739,740] ?[741,742] name[743,748] :[749,750] true[751,755] )[755,756] ,[756,757] ([758,759] name[759,763] =[764,765] ([766,767] name[767,772] =[773,774] name[775,779] ([779,780] name[780,781] )[781,782] )[782,783] ==/!=/===/!==[784,787] null[788,792] &&[793,795] name[796,801] ==/!=/===/!==[802,805] void[806,810] num[811,812] ?[813,814] name[815,820] :[821,822] name[823,827] ([827,828] string[828,831|829,830]="b" )[831,832] )[832,833] ==/!=/===/!==[834,837] null[838,842] &&[843,845] name[846,850] ==/!=/===/!==[851,854] void[855,859] num[860,861] ?[862,863] name[864,868] :[869,870] string[871,874|872,873]="c" ,[874,875] ([876,877] ([877,878] name[878,883] =[884,885] name[886,891] ==/!=/===/!==[892,895] null[896,900] ||[901,903] name[904,909] ==/!=/===/!==[910,913] void[914,918] num[919,920] ?[921,922] void[923,927] num[928,929] :[930,931] name[932,937] .[937,938] name[938,944] )[944,945] ==/!=/===/!==[946,949] null[950,954] &&[955,957] name[958,963] ==/!=/===/!==[964,967] void[968,972] num[973,974] ?[975,976] name[977,982] :[983,984] +/-[985,986] num[986,987] )[987,988] +/-[989,990] num[991,992] )[992,993] ;[993,994] name[999,1004] ==/!=/===/!==[1005,1008] null[1009,1013] &&[1014,1016] name[1017,1022] ==/!=/===/!==[1023,1026] void[1027,1031] num[1032,1033] ?[1034,1035] name[1036,1041] :[1042,1043] name[1044,1048] ([1048,1049] string[1049,1057|1050,1056]="unread" )[1057,1058] ;[1058,1059] }[1060,1061] name[1062,1069] .[1069,1070] name[1070,1073] ([1073,1074] name[1074,1078] .[1078,1079] name[1079,1088] ([1088,1089] name[1089,1092] )[1092,1093] )[1093,1094] ;[1094,1095] end=1096
```

## parses: tree

```
Program[0,1096] sourceType="module"
  body[0]: VariableDeclaration[80,93] kind="var"
    declarations: VariableDeclarator[84,92]
      id: Identifier[84,87] name="log"
      init: ArrayExpression[90,92]
  body[1]: VariableDeclaration[94,169] kind="var"
    declarations: VariableDeclarator[98,168]
      id: Identifier[98,102] name="note"
      init: FunctionExpression[105,168]
        id: Identifier[114,118] name="note"
        params: Identifier[119,124] name="value"
        body: BlockStatement[126,168]
          body[0]: ExpressionStatement[132,148]
            expression: CallExpression[132,147]
              callee: MemberExpression[132,140]
                object: Identifier[132,135] name="log"
                property: Identifier[136,140] name="push"
              arguments: Identifier[141,146] name="value"
          body[1]: ReturnStatement[153,166]
            argument: Identifier[160,165] name="value"
  body[2]: VariableDeclaration[170,353] kind="var"
    declarations: VariableDeclarator[174,352]
      id: Identifier[174,178] name="pick"
      init: FunctionExpression[181,352]
        id: Identifier[190,194] name="pick"
        params: Identifier[195,200] name="value"
        body: BlockStatement[202,352]
          body[0]: IfStatement[208,277]
            test: ConditionalExpression[212,262]
              test: LogicalExpression[212,246] operator="&&"
                left: BinaryExpression[212,226] operator="!=="
                  left: Identifier[212,217] name="value"
                  right: Literal[222,226] raw="null"
                right: BinaryExpression[230,246] operator="!=="
                  left: Identifier[230,235] name="value"
                  right: UnaryExpression[240,246] prefix operator="void"
                    argument: Literal[245,246] value=0 raw="0"
              consequent: Identifier[249,254] name="value"
              alternate: Literal[257,262] value=false raw="false"
            consequent: ReturnStatement[264,277]
              argument: Literal[271,276] value="set" raw="\"set\""
          body[1]: ReturnStatement[282,350]
            argument: ConditionalExpression[289,349]
              test: LogicalExpression[289,323] operator="&&"
                left: BinaryExpression[289,303] operator="!=="
                  left: Identifier[289,294] name="value"
                  right: Literal[299,303] raw="null"
                right: BinaryExpression[307,323] operator="!=="
                  left: Identifier[307,312] name="value"
                  right: UnaryExpression[317,323] prefix operator="void"
                    argument: Literal[322,323] value=0 raw="0"
              consequent: Identifier[326,331] name="value"
              alternate: CallExpression[334,349]
                callee: Identifier[334,338] name="note"
                arguments: Literal[339,348] value="default" raw="\"default\""
  body[3]: ForStatement[354,1061]
    init: VariableDeclaration[358,440] kind="var"
      declarations[0]: VariableDeclarator[362,368]
        id: Identifier[362,364] name="_i"
        init: Literal[367,368] value=0 raw="0"
      declarations[1]: VariableDeclarator[370,440]
        id: Identifier[370,375] name="_iter"
        init: ArrayExpression[378,440]
          elements[0]: Literal[384,385] value=0 raw="0"
          elements[1]: Literal[391,393] raw="\"\""
          elements[2]: Literal[399,404] value=false raw="false"
          elements[3]: Literal[410,414] raw="null"
          elements[4]: Identifier[420,429] name="undefined"
          elements[5]: Literal[435,438] value="x" raw="\"x\""
    test: BinaryExpression[442,459] operator="<"
      left: Identifier[442,444] name="_i"
      right: MemberExpression[447,459]
        object: Identifier[447,452] name="_iter"
        property: Identifier[453,459] name="length"
    update: UpdateExpression[461,465] operator="++"
      argument: Identifier[461,463] name="_i"
    body: BlockStatement[466,1061]
      body[0]: VariableDeclaration[472,494] kind="var"
        declarations: VariableDeclarator[476,493]
          id: Identifier[476,481] name="value"
          init: MemberExpression[484,493] computed
            object: Identifier[484,489] name="_iter"
            property: Identifier[490,492] name="_i"
      body[1]: VariableDeclaration[499,522] kind="var"
        declarations[0]: VariableDeclarator[503,507]
          id: Identifier[503,507] name="_ref"
        declarations[1]: VariableDeclarator[509,514]
          id: Identifier[509,514] name="_note"
        declarations[2]: VariableDeclarator[516,521]
          id: Identifier[516,521] name="_ref1"
      body[2]: VariableDeclaration[527,562] kind="var"
        declarations: VariableDeclarator[531,561]
          id: Identifier[531,532] name="a"
          init: MemberExpression[535,561]
            object: ObjectExpression[535,559]
              properties: Property[545,553] kind="init"
                key: Identifier[545,546] name="a"
                value: Identifier[548,553] name="value"
            property: Identifier[560,561] name="a"
      body[3]: ExpressionStatement[567,994]
        expression: CallExpression[567,993]
          callee: MemberExpression[567,578]
            object: Identifier[567,574] name="console"
            property: Identifier[575,578] name="log"
          arguments[0]: CallExpression[579,590]
            callee: Identifier[579,583] name="pick"
            arguments: Identifier[584,589] name="value"
          arguments[1]: ConditionalExpression[592,640]
            test: LogicalExpression[592,626] operator="&&"
              left: BinaryExpression[592,606] operator="!=="
                left: Identifier[592,597] name="value"
                right: Literal[602,606] raw="null"
              right: BinaryExpression[610,626] operator="!=="
                left: Identifier[610,615] name="value"
                right: UnaryExpression[620,626] prefix operator="void"
                  argument: Literal[625,626] value=0 raw="0"
            consequent: Identifier[629,634] name="value"
            alternate: Literal[637,640] value="d" raw="\"d\""
          arguments[2]: BinaryExpression[642,702] operator="==="
            left: ConditionalExpression[643,692]
              test: LogicalExpression[643,677] operator="&&"
                left: BinaryExpression[643,657] operator="!=="
                  left: Identifier[643,648] name="value"
                  right: Literal[653,657] raw="null"
                right: BinaryExpression[661,677] operator="!=="
                  left: Identifier[661,666] name="value"
                  right: UnaryExpression[671,677] prefix operator="void"
                    argument: Literal[676,677] value=0 raw="0"
              consequent: Identifier[680,685] name="value"
              alternate: Literal[688,692] raw="null"
            right: Literal[698,702] raw="null"
          arguments[3]: UnaryExpression[704,756] prefix operator="!"
            argument: ConditionalExpression[706,755]
              test: LogicalExpression[706,740] operator="&&"
                left: BinaryExpression[706,720] operator="!=="
                  left: Identifier[706,711] name="value"
                  right: Literal[716,720] raw="null"
                right: BinaryExpression[724,740] operator="!=="
                  left: Identifier[724,729] name="value"
                  right: UnaryExpression[734,740] prefix operator="void"
                    argument: Literal[739,740] value=0 raw="0"
              consequent: Identifier[743,748] name="value"
              alternate: Literal[751,755] value=true raw="true"
          arguments[4]: ConditionalExpression[758,874]
            test: LogicalExpression[758,861] operator="&&"
              left: BinaryExpression[758,842] operator="!=="
                left: AssignmentExpression[759,832] operator="="
                  left: Identifier[759,763] name="_ref"
                  right: ConditionalExpression[766,832]
                    test: LogicalExpression[766,812] operator="&&"
                      left: BinaryExpression[766,792] operator="!=="
                        left: AssignmentExpression[767,782] operator="="
                          left: Identifier[767,772] name="_note"
                          right: CallExpression[775,782]
                            callee: Identifier[775,779] name="note"
                            arguments: Identifier[780,781] name="a"
                        right: Literal[788,792] raw="null"
                      right: BinaryExpression[796,812] operator="!=="
                        left: Identifier[796,801] name="_note"
                        right: UnaryExpression[806,812] prefix operator="void"
                          argument: Literal[811,812] value=0 raw="0"
                    consequent: Identifier[815,820] name="_note"
                    alternate: CallExpression[823,832]
                      callee: Identifier[823,827] name="note"
                      arguments: Literal[828,831] value="b" raw="\"b\""
                right: Literal[838,842] raw="null"
              right: BinaryExpression[846,861] operator="!=="
                left: Identifier[846,850] name="_ref"
                right: UnaryExpression[855,861] prefix operator="void"
                  argument: Literal[860,861] value=0 raw="0"
            consequent: Identifier[864,868] name="_ref"
            alternate: Literal[871,874] value="c" raw="\"c\""
          arguments[5]: BinaryExpression[876,992] operator="+"
            left: ConditionalExpression[877,987]
              test: LogicalExpression[877,974] operator="&&"
                left: BinaryExpression[877,954] operator="!=="
                  left: AssignmentExpression[878,944] operator="="
                    left: Identifier[878,883] name="_ref1"
                    right: ConditionalExpression[886,944]
                      test: LogicalExpression[886,920] operator="||"
                        left: BinaryExpression[886,900] operator="==="
                          left: Identifier[886,891] name="value"
                          right: Literal[896,900] raw="null"
                        right: BinaryExpression[904,920] operator="==="
                          left: Identifier[904,909] name="value"
                          right: UnaryExpression[914,920] prefix operator="void"
                            argument: Literal[919,920] value=0 raw="0"
                      consequent: UnaryExpression[923,929] prefix operator="void"
                        argument: Literal[928,929] value=0 raw="0"
                      alternate: MemberExpression[932,944]
                        object: Identifier[932,937] name="value"
                        property: Identifier[938,944] name="length"
                  right: Literal[950,954] raw="null"
                right: BinaryExpression[958,974] operator="!=="
                  left: Identifier[958,963] name="_ref1"
                  right: UnaryExpression[968,974] prefix operator="void"
                    argument: Literal[973,974] value=0 raw="0"
              consequent: Identifier[977,982] name="_ref1"
              alternate: UnaryExpression[985,987] prefix operator="-"
                argument: Literal[986,987] value=1 raw="1"
            right: Literal[991,992] value=1 raw="1"
      body[4]: ExpressionStatement[999,1059]
        expression: ConditionalExpression[999,1058]
          test: LogicalExpression[999,1033] operator="&&"
            left: BinaryExpression[999,1013] operator="!=="
              left: Identifier[999,1004] name="value"
              right: Literal[1009,1013] raw="null"
            right: BinaryExpression[1017,1033] operator="!=="
              left: Identifier[1017,1022] name="value"
              right: UnaryExpression[1027,1033] prefix operator="void"
                argument: Literal[1032,1033] value=0 raw="0"
          consequent: Identifier[1036,1041] name="value"
          alternate: CallExpression[1044,1058]
            callee: Identifier[1044,1048] name="note"
            arguments: Literal[1049,1057] value="unread" raw="\"unread\""
  body[4]: ExpressionStatement[1062,1095]
    expression: CallExpression[1062,1094]
      callee: MemberExpression[1062,1073]
        object: Identifier[1062,1069] name="console"
        property: Identifier[1070,1073] name="log"
      arguments: CallExpression[1074,1093]
        callee: MemberExpression[1074,1088]
          object: Identifier[1074,1078] name="JSON"
          property: Identifier[1079,1088] name="stringify"
        arguments: Identifier[1089,1092] name="log"
```

## prints {"mode":"beautify"}: code

```
var log = [];
var note = function note(value) {
  log.push(value);
  return value;
};
var pick = function pick(value) {
  if (value !== null && value !== void 0 ? value : false) return "set";
  return value !== null && value !== void 0 ? value : note("default");
};
for (
  var _i = 0, _iter = [0, "", false, null, undefined, "x"]; _i <
    _iter.length; _i++
) {
  var value = _iter[_i];
  var _ref, _note, _ref1;
  var a =
    {
      a: value,
    }.a;
  console.log(
    pick(value),
    value !== null && value !== void 0 ? value : "d",
    (value !== null && value !== void 0 ? value : null) === null,
    !(value !== null && value !== void 0 ? value : true),
    (
          _ref = (_note = note(a)) !== null && _note !== void 0 ? _note : note(
            "b"
          )
        ) !==
        null &&
      _ref !== void 0 ? _ref : "c",
    (
        (_ref1 = value === null || value === void 0 ? void 0 : value.length) !==
            null &&
          _ref1 !== void 0 ? _ref1 : -1
      ) +
      1
  );
  value !== null && value !== void 0 ? value : note("unread");
}
console.log(JSON.stringify(log));
```

## prints {"mode":"minify"}: code

```
var log=[];var note=function note(value){log.push(value);return value};var pick=function pick(value){if(value!==null&&value!==void 0?value:false)return"set";return value!==null&&value!==void 0?value:note("default")};for(var _i=0,_iter=[0,"",false,null,undefined,"x"];_i<_iter.length;_i++){var value=_iter[_i];var _ref,_note,_ref1;var a={a:value}.a;console.log(pick(value),value!==null&&value!==void 0?value:"d",(value!==null&&value!==void 0?value:null)===null,!(value!==null&&value!==void 0?value:true),(_ref=(_note=note(a))!==null&&_note!==void 0?_note:note("b"))!==null&&_ref!==void 0?_ref:"c",((_ref1=value===null||value===void 0?void 0:value.length)!==null&&_ref1!==void 0?_ref1:-1)+1);value!==null&&value!==void 0?value:note("unread")}console.log(JSON.stringify(log));
```

## prints {"mode":"minify","module":false,"ecma":2020,"compress":{"ecma":2020}}: code

```
for(var log=[],note=function(l){return log.push(l),l},pick=function(l){return l?`set`:l??note(`default`)},_i=0,_iter=[0,``,!1,null,void 0,`x`];_i<_iter.length;_i++){var value=_iter[_i],_ref,_note,_ref1,a=value;console.log(pick(value),value??`d`,(value??null)===null,!(value??!0),(_ref=(_note=note(a))!=null?_note:note(`b`))!=null?_ref:`c`,((_ref1=value?.length)!=null?_ref1:-1)+1),value??note(`unread`)}console.log(JSON.stringify(log));
```

## prints {"mode":"minify","module":false,"ecma":2020,"toplevel":true,"compress":{"ecma":2020,"passes":2}}: code

```
for(var l=[],u=function(u){return l.push(u),u},v=function(l){return l?`set`:l??u(`default`)},e=0,n=[0,``,!1,null,void 0,`x`];e<n.length;e++){var a=n[e],o,i,r,d=a;console.log(v(a),a??`d`,(a??null)===null,!(a??!0),(o=(i=u(d))!=null?i:u(`b`))!=null?o:`c`,((r=a?.length)!=null?r:-1)+1),a??u(`unread`)}console.log(JSON.stringify(l));
```

## prints {"mode":"minify","module":false,"ecma":5,"mangle":false,"compress":{"ecma":5,"pure_getters":false,"pure_conversions":false}}: code

```
for(var log=[],note=function(value){return log.push(value),value},pick=function(value){return value?"set":value!=null?value:note("default")},_i=0,_iter=[0,"",!1,null,void 0,"x"];_i<_iter.length;_i++){var value=_iter[_i],_ref,_note,_ref1,a=value;console.log(pick(value),value!=null?value:"d",(value!=null?value:null)===null,value!=null&&!value,(_ref=(_note=note(a))!=null?_note:note("b"))!=null?_ref:"c",((_ref1=value==null?void 0:value.length)!=null?_ref1:-1)+1),value!=null||note("unread")}console.log(JSON.stringify(log));
```

## prints {"mode":"copy"}: code

```
// _shared/downlevel/nullish-coalescing.js compiled by swc 1.15.47, target es5.
var log = [];
var note = function note(value) {
    log.push(value);
    return value;
};
var pick = function pick(value) {
    if (value !== null && value !== void 0 ? value : false) return "set";
    return value !== null && value !== void 0 ? value : note("default");
};
for(var _i = 0, _iter = [
    0,
    "",
    false,
    null,
    undefined,
    "x"
]; _i < _iter.length; _i++){
    var value = _iter[_i];
    var _ref, _note, _ref1;
    var a = {
        a: value
    }.a;
    console.log(pick(value), value !== null && value !== void 0 ? value : "d", (value !== null && value !== void 0 ? value : null) === null, !(value !== null && value !== void 0 ? value : true), (_ref = (_note = note(a)) !== null && _note !== void 0 ? _note : note("b")) !== null && _ref !== void 0 ? _ref : "c", ((_ref1 = value === null || value === void 0 ? void 0 : value.length) !== null && _ref1 !== void 0 ? _ref1 : -1) + 1);
    value !== null && value !== void 0 ? value : note("unread");
}
console.log(JSON.stringify(log));

```
