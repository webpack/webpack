## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] )[19,20] {[21,22] var[24,27] name[28,34] =[35,36] typeof[37,43] name[44,49] ==/!=/===/!==[50,53] string[54,64|55,63]="function" ?[65,66] name[67,72] ([72,73] )[73,74] :[75,76] name[77,82] ;[82,83] name[85,92] .[92,93] name[93,96] ([96,97] name[97,103] )[103,104] ;[104,105] return[107,113] string[114,122|115,121]="stirng" ==/!=/===/!==[123,125] typeof[126,132] name[133,139] &&[140,142] name[143,150] .[150,151] name[151,154] ([154,155] string[155,168|156,167]="unreachable" )[168,169] ;[169,170] }[171,172] function[173,181] name[182,189] ([189,190] name[190,195] )[195,196] {[197,198] var[200,203] name[204,210] =[211,212] typeof[213,219] name[220,225] ==/!=/===/!==[226,229] string[230,240|231,239]="function" ?[241,242] name[243,248] ([248,249] )[249,250] :[251,252] name[253,258] ;[258,259] function[261,269] name[270,274] ([274,275] )[275,276] {[277,278] return[279,285] name[286,292] ;[292,293] }[294,295] name[297,304] .[304,305] name[305,308] ([308,309] name[309,313] ([313,314] )[314,315] )[315,316] ;[316,317] return[319,325] string[326,334|327,333]="stirng" ==/!=/===/!==[335,337] typeof[338,344] name[345,351] ;[351,352] }[353,354] function[355,363] name[364,370] ([370,371] name[371,376] )[376,377] {[378,379] var[381,384] name[385,391] =[392,393] typeof[394,400] name[401,406] ==/!=/===/!==[407,410] string[411,421|412,420]="function" ?[422,423] name[424,429] ([429,430] )[430,431] :[432,433] name[434,439] ;[439,440] name[442,449] .[449,450] name[450,453] ([453,454] name[454,458] ([458,459] string[459,467|460,466]="result" )[467,468] )[468,469] ;[469,470] return[472,478] string[479,487|480,486]="stirng" ==/!=/===/!==[488,490] typeof[491,497] name[498,504] ;[504,505] }[506,507] name[508,515] .[515,516] name[516,519] ([519,520] name[520,524] ([524,525] num[525,526] )[526,527] ,[527,528] name[529,533] ([533,534] function[534,542] ([543,544] )[544,545] {[546,547] return[548,554] num[555,556] ;[556,557] }[558,559] )[559,560] )[560,561] ;[561,562] name[563,570] .[570,571] name[571,574] ([574,575] name[575,582] ([582,583] num[583,584] )[584,585] ,[585,586] name[587,594] ([594,595] function[595,603] ([604,605] )[605,606] {[607,608] return[609,615] num[616,617] ;[617,618] }[619,620] )[620,621] )[621,622] ;[622,623] name[624,631] .[631,632] name[632,635] ([635,636] name[636,642] ([642,643] num[643,644] )[644,645] ,[645,646] name[647,653] ([653,654] function[654,662] ([663,664] )[664,665] {[666,667] return[668,674] num[675,676] ;[676,677] }[678,679] )[679,680] )[680,681] ;[681,682] name[683,690] .[690,691] name[691,694] ([694,695] typeof[695,701] name[702,709] )[709,710] ;[710,711] end=712
```

## parses: tree

```
Program[0,712] sourceType="module"
  body[0]: FunctionDeclaration[0,172]
    id: Identifier[9,13] name="kept"
    params: Identifier[14,19] name="value"
    body: BlockStatement[21,172]
      body[0]: VariableDeclaration[24,83] kind="var"
        declarations: VariableDeclarator[28,82]
          id: Identifier[28,34] name="result"
          init: ConditionalExpression[37,82]
            test: BinaryExpression[37,64] operator="==="
              left: UnaryExpression[37,49] prefix operator="typeof"
                argument: Identifier[44,49] name="value"
              right: Literal[54,64] value="function" raw="\"function\""
            consequent: CallExpression[67,74]
              callee: Identifier[67,72] name="value"
            alternate: Identifier[77,82] name="value"
      body[1]: ExpressionStatement[85,105]
        expression: CallExpression[85,104]
          callee: MemberExpression[85,96]
            object: Identifier[85,92] name="console"
            property: Identifier[93,96] name="log"
          arguments: Identifier[97,103] name="result"
      body[2]: ReturnStatement[107,170]
        argument: LogicalExpression[114,169] operator="&&"
          left: BinaryExpression[114,139] operator="=="
            left: Literal[114,122] value="stirng" raw="\"stirng\""
            right: UnaryExpression[126,139] prefix operator="typeof"
              argument: Identifier[133,139] name="result"
          right: CallExpression[143,169]
            callee: MemberExpression[143,154]
              object: Identifier[143,150] name="console"
              property: Identifier[151,154] name="log"
            arguments: Literal[155,168] value="unreachable" raw="\"unreachable\""
  body[1]: FunctionDeclaration[173,354]
    id: Identifier[182,189] name="escaped"
    params: Identifier[190,195] name="value"
    body: BlockStatement[197,354]
      body[0]: VariableDeclaration[200,259] kind="var"
        declarations: VariableDeclarator[204,258]
          id: Identifier[204,210] name="result"
          init: ConditionalExpression[213,258]
            test: BinaryExpression[213,240] operator="==="
              left: UnaryExpression[213,225] prefix operator="typeof"
                argument: Identifier[220,225] name="value"
              right: Literal[230,240] value="function" raw="\"function\""
            consequent: CallExpression[243,250]
              callee: Identifier[243,248] name="value"
            alternate: Identifier[253,258] name="value"
      body[1]: FunctionDeclaration[261,295]
        id: Identifier[270,274] name="read"
        body: BlockStatement[277,295]
          body: ReturnStatement[279,293]
            argument: Identifier[286,292] name="result"
      body[2]: ExpressionStatement[297,317]
        expression: CallExpression[297,316]
          callee: MemberExpression[297,308]
            object: Identifier[297,304] name="console"
            property: Identifier[305,308] name="log"
          arguments: CallExpression[309,315]
            callee: Identifier[309,313] name="read"
      body[3]: ReturnStatement[319,352]
        argument: BinaryExpression[326,351] operator="=="
          left: Literal[326,334] value="stirng" raw="\"stirng\""
          right: UnaryExpression[338,351] prefix operator="typeof"
            argument: Identifier[345,351] name="result"
  body[2]: FunctionDeclaration[355,507]
    id: Identifier[364,370] name="pinned"
    params: Identifier[371,376] name="value"
    body: BlockStatement[378,507]
      body[0]: VariableDeclaration[381,440] kind="var"
        declarations: VariableDeclarator[385,439]
          id: Identifier[385,391] name="result"
          init: ConditionalExpression[394,439]
            test: BinaryExpression[394,421] operator="==="
              left: UnaryExpression[394,406] prefix operator="typeof"
                argument: Identifier[401,406] name="value"
              right: Literal[411,421] value="function" raw="\"function\""
            consequent: CallExpression[424,431]
              callee: Identifier[424,429] name="value"
            alternate: Identifier[434,439] name="value"
      body[1]: ExpressionStatement[442,470]
        expression: CallExpression[442,469]
          callee: MemberExpression[442,453]
            object: Identifier[442,449] name="console"
            property: Identifier[450,453] name="log"
          arguments: CallExpression[454,468]
            callee: Identifier[454,458] name="eval"
            arguments: Literal[459,467] value="result" raw="\"result\""
      body[2]: ReturnStatement[472,505]
        argument: BinaryExpression[479,504] operator="=="
          left: Literal[479,487] value="stirng" raw="\"stirng\""
          right: UnaryExpression[491,504] prefix operator="typeof"
            argument: Identifier[498,504] name="result"
  body[3]: ExpressionStatement[508,562]
    expression: CallExpression[508,561]
      callee: MemberExpression[508,519]
        object: Identifier[508,515] name="console"
        property: Identifier[516,519] name="log"
      arguments[0]: CallExpression[520,527]
        callee: Identifier[520,524] name="kept"
        arguments: Literal[525,526] value=4 raw="4"
      arguments[1]: CallExpression[529,560]
        callee: Identifier[529,533] name="kept"
        arguments: FunctionExpression[534,559]
          body: BlockStatement[546,559]
            body: ReturnStatement[548,557]
              argument: Literal[555,556] value=7 raw="7"
  body[4]: ExpressionStatement[563,623]
    expression: CallExpression[563,622]
      callee: MemberExpression[563,574]
        object: Identifier[563,570] name="console"
        property: Identifier[571,574] name="log"
      arguments[0]: CallExpression[575,585]
        callee: Identifier[575,582] name="escaped"
        arguments: Literal[583,584] value=5 raw="5"
      arguments[1]: CallExpression[587,621]
        callee: Identifier[587,594] name="escaped"
        arguments: FunctionExpression[595,620]
          body: BlockStatement[607,620]
            body: ReturnStatement[609,618]
              argument: Literal[616,617] value=8 raw="8"
  body[5]: ExpressionStatement[624,682]
    expression: CallExpression[624,681]
      callee: MemberExpression[624,635]
        object: Identifier[624,631] name="console"
        property: Identifier[632,635] name="log"
      arguments[0]: CallExpression[636,645]
        callee: Identifier[636,642] name="pinned"
        arguments: Literal[643,644] value=6 raw="6"
      arguments[1]: CallExpression[647,680]
        callee: Identifier[647,653] name="pinned"
        arguments: FunctionExpression[654,679]
          body: BlockStatement[666,679]
            body: ReturnStatement[668,677]
              argument: Literal[675,676] value=9 raw="9"
  body[6]: ExpressionStatement[683,711]
    expression: CallExpression[683,710]
      callee: MemberExpression[683,694]
        object: Identifier[683,690] name="console"
        property: Identifier[691,694] name="log"
      arguments: UnaryExpression[695,709] prefix operator="typeof"
        argument: Identifier[702,709] name="missing"
```

## prints {"mode":"beautify"}: code

```
function kept(value) {
  var result = typeof value === "function" ? value() : value;
  console.log(result);
  return "stirng" == typeof result && console.log("unreachable");
}
function escaped(value) {
  var result = typeof value === "function" ? value() : value;
  function read() {
    return result;
  }
  console.log(read());
  return "stirng" == typeof result;
}
function pinned(value) {
  var result = typeof value === "function" ? value() : value;
  console.log(eval("result"));
  return "stirng" == typeof result;
}
console.log(
  kept(4),
  kept(function () {
    return 7;
  })
);
console.log(
  escaped(5),
  escaped(function () {
    return 8;
  })
);
console.log(
  pinned(6),
  pinned(function () {
    return 9;
  })
);
console.log(typeof missing);
```

## prints {"mode":"minify"}: code

```
function kept(value){var result=typeof value==="function"?value():value;console.log(result);return"stirng"==typeof result&&console.log("unreachable")}function escaped(value){var result=typeof value==="function"?value():value;function read(){return result}console.log(read());return"stirng"==typeof result}function pinned(value){var result=typeof value==="function"?value():value;console.log(eval("result"));return"stirng"==typeof result}console.log(kept(4),kept(function(){return 7}));console.log(escaped(5),escaped(function(){return 8}));console.log(pinned(6),pinned(function(){return 9}));console.log(typeof missing);
```

## prints {"mode":"minify","compress":{"ecma":2020},"mangle":true,"ecma":2020}: code

```
function kept(n){var e=`function`==typeof n?n():n;return console.log(e),!1}function escaped(n){var e=`function`==typeof n?n():n;return console.log(e),!1}function pinned(value){var result=`function`==typeof value?value():value;return console.log(eval(`result`)),!1}console.log(kept(4),kept(function(){return 7})),console.log(escaped(5),escaped(function(){return 8})),console.log(pinned(6),pinned(function(){return 9})),console.log(typeof missing);
```

## prints {"mode":"copy"}: code

```
function kept(value) {
 var result = typeof value === "function" ? value() : value;
 console.log(result);
 return "stirng" == typeof result && console.log("unreachable");
}
function escaped(value) {
 var result = typeof value === "function" ? value() : value;
 function read() { return result; }
 console.log(read());
 return "stirng" == typeof result;
}
function pinned(value) {
 var result = typeof value === "function" ? value() : value;
 console.log(eval("result"));
 return "stirng" == typeof result;
}
console.log(kept(4), kept(function () { return 7; }));
console.log(escaped(5), escaped(function () { return 8; }));
console.log(pinned(6), pinned(function () { return 9; }));
console.log(typeof missing);

```
