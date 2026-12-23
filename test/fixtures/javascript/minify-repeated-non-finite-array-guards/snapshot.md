## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,22] )[22,23] {[24,25] name[27,34] .[34,35] name[35,38] ([38,39] name[39,45] .[45,46] name[46,49] ([49,50] name[50,55] =>[56,58] name[59,65] .[65,66] name[66,71] ([71,72] name[72,77] )[77,78] ?[79,80] string[81,86|82,85]="nan" :[87,88] name[89,94] ==/!=/===/!==[95,98] name[99,107] ?[108,109] string[110,116|111,115]="+inf" :[117,118] name[119,124] ==/!=/===/!==[125,128] +/-[129,130] name[130,138] ?[139,140] string[141,147|142,146]="-inf" :[148,149] name[150,156] ([156,157] name[157,162] )[162,163] )[163,164] .[164,165] name[165,169] ([169,170] )[170,171] )[171,172] ;[172,173] }[174,175] name[176,182] ([182,183] [[183,184] name[184,187] ,[187,188] num[189,190] /[191,192] num[193,194] ,[194,195] +/-[196,197] num[197,198] /[199,200] num[201,202] ,[202,203] num[204,205] /[206,207] +/-[208,209] num[209,210] ,[210,211] num[212,213] /[214,215] num[216,217] ][217,218] )[218,219] ;[219,220] name[221,227] ([227,228] [[228,229] name[229,232] ,[232,233] num[234,235] /[236,237] num[238,239] ,[239,240] num[241,242] /[243,244] num[245,246] ][246,247] )[247,248] ;[248,249] name[250,256] ([256,257] [[257,258] name[258,261] ,[261,262] num[263,264] /[265,266] num[267,268] ,[268,269] +/-[270,271] num[271,272] /[273,274] num[275,276] ,[276,277] num[278,279] ][279,280] )[280,281] ;[281,282] name[283,289] ([289,290] [[290,291] name[291,294] ,[294,295] ,[296,297] num[298,299] /[300,301] num[302,303] ,[303,304] +/-[305,306] num[306,307] /[308,309] num[310,311] ][311,312] )[312,313] ;[313,314] name[315,321] ([321,322] [[322,323] name[323,326] ,[326,327] ...[328,331] [[331,332] num[332,333] /[334,335] num[336,337] ][337,338] ,[338,339] +/-[340,341] num[341,342] /[343,344] num[345,346] ][346,347] )[347,348] ;[348,349] name[350,356] ([356,357] [[357,358] name[358,361] ,[361,362] comment[363,384|365,382|363,365]/* num[385,386] /[387,388] num[389,390] ,[390,391] +/-[392,393] num[393,394] /[395,396] num[397,398] ][398,399] )[399,400] ;[400,401] function[402,410] name[411,417] ([417,418] name[418,421] )[421,422] {[423,424] name[426,432] ([432,433] [[433,434] name[434,437] ,[437,438] num[439,440] /[441,442] num[443,444] ,[444,445] +/-[446,447] num[447,448] /[449,450] num[451,452] ,[452,453] num[454,455] /[456,457] +/-[458,459] num[459,460] ][460,461] )[461,462] ;[462,463] }[464,465] name[466,472] ([472,473] num[473,474] )[474,475] ;[475,476] function[477,485] name[486,494] ([494,495] name[495,501] )[501,502] {[503,504] name[506,512] ([512,513] [[513,514] name[514,520] .[520,521] name[521,524] ,[524,525] num[526,527] /[528,529] num[530,531] ,[531,532] +/-[533,534] num[534,535] /[536,537] num[538,539] ][539,540] )[540,541] ;[541,542] }[543,544] name[545,553] ([553,554] {[554,555] name[556,559] name[560,563] ([563,564] )[564,565] {[566,567] name[568,575] .[575,576] name[576,579] ([579,580] string[580,588|581,587]="getter" )[588,589] ;[589,590] return[591,597] num[598,599] ;[599,600] }[601,602] }[603,604] )[604,605] ;[605,606] function[607,615] name[616,622] ([622,623] )[623,624] {[625,626] var[628,631] name[632,635] =[636,637] num[638,639] ;[639,640] name[642,646] ([646,647] string[647,656|648,655]="NaN = 9" )[656,657] ;[657,658] name[660,666] ([666,667] [[667,668] name[668,671] ,[671,672] num[673,674] /[675,676] num[677,678] ,[678,679] +/-[680,681] num[681,682] /[683,684] num[685,686] ][686,687] )[687,688] ;[688,689] }[690,691] name[692,698] ([698,699] )[699,700] ;[700,701] name[702,709] .[709,710] name[710,713] ([713,714] name[714,717] ,[717,718] +/-[719,720] name[720,723] ,[723,724] name[725,728] **[729,731] num[732,733] ,[733,734] name[735,741] .[741,742] name[742,744] ([744,745] +/-[745,746] num[746,747] ,[747,748] num[749,750] )[750,751] )[751,752] ;[752,753] end=754
```

## parses: tree

```
Program[0,754] sourceType="module"
  body[0]: FunctionDeclaration[0,175]
    id: Identifier[9,15] name="report"
    params: Identifier[16,22] name="values"
    body: BlockStatement[24,175]
      body: ExpressionStatement[27,173]
        expression: CallExpression[27,172]
          callee: MemberExpression[27,38]
            object: Identifier[27,34] name="console"
            property: Identifier[35,38] name="log"
          arguments: CallExpression[39,171]
            callee: MemberExpression[39,169]
              object: CallExpression[39,164]
                callee: MemberExpression[39,49]
                  object: Identifier[39,45] name="values"
                  property: Identifier[46,49] name="map"
                arguments: ArrowFunctionExpression[50,163] expression
                  params: Identifier[50,55] name="value"
                  body: ConditionalExpression[59,163]
                    test: CallExpression[59,78]
                      callee: MemberExpression[59,71]
                        object: Identifier[59,65] name="Number"
                        property: Identifier[66,71] name="isNaN"
                      arguments: Identifier[72,77] name="value"
                    consequent: Literal[81,86] value="nan" raw="\"nan\""
                    alternate: ConditionalExpression[89,163]
                      test: BinaryExpression[89,107] operator="==="
                        left: Identifier[89,94] name="value"
                        right: Identifier[99,107] name="Infinity"
                      consequent: Literal[110,116] value="+inf" raw="\"+inf\""
                      alternate: ConditionalExpression[119,163]
                        test: BinaryExpression[119,138] operator="==="
                          left: Identifier[119,124] name="value"
                          right: UnaryExpression[129,138] prefix operator="-"
                            argument: Identifier[130,138] name="Infinity"
                        consequent: Literal[141,147] value="-inf" raw="\"-inf\""
                        alternate: CallExpression[150,163]
                          callee: Identifier[150,156] name="String"
                          arguments: Identifier[157,162] name="value"
              property: Identifier[165,169] name="join"
  body[1]: ExpressionStatement[176,220]
    expression: CallExpression[176,219]
      callee: Identifier[176,182] name="report"
      arguments: ArrayExpression[183,218]
        elements[0]: Identifier[184,187] name="NaN"
        elements[1]: BinaryExpression[189,194] operator="/"
          left: Literal[189,190] value=1 raw="1"
          right: Literal[193,194] value=0 raw="0"
        elements[2]: BinaryExpression[196,202] operator="/"
          left: UnaryExpression[196,198] prefix operator="-"
            argument: Literal[197,198] value=1 raw="1"
          right: Literal[201,202] value=0 raw="0"
        elements[3]: BinaryExpression[204,210] operator="/"
          left: Literal[204,205] value=1 raw="1"
          right: UnaryExpression[208,210] prefix operator="-"
            argument: Literal[209,210] value=0 raw="0"
        elements[4]: BinaryExpression[212,217] operator="/"
          left: Literal[212,213] value=0 raw="0"
          right: Literal[216,217] value=0 raw="0"
  body[2]: ExpressionStatement[221,249]
    expression: CallExpression[221,248]
      callee: Identifier[221,227] name="report"
      arguments: ArrayExpression[228,247]
        elements[0]: Identifier[229,232] name="NaN"
        elements[1]: BinaryExpression[234,239] operator="/"
          left: Literal[234,235] value=1 raw="1"
          right: Literal[238,239] value=0 raw="0"
        elements[2]: BinaryExpression[241,246] operator="/"
          left: Literal[241,242] value=0 raw="0"
          right: Literal[245,246] value=0 raw="0"
  body[3]: ExpressionStatement[250,282]
    expression: CallExpression[250,281]
      callee: Identifier[250,256] name="report"
      arguments: ArrayExpression[257,280]
        elements[0]: Identifier[258,261] name="NaN"
        elements[1]: BinaryExpression[263,268] operator="/"
          left: Literal[263,264] value=1 raw="1"
          right: Literal[267,268] value=0 raw="0"
        elements[2]: BinaryExpression[270,276] operator="/"
          left: UnaryExpression[270,272] prefix operator="-"
            argument: Literal[271,272] value=1 raw="1"
          right: Literal[275,276] value=0 raw="0"
        elements[3]: Literal[278,279] value=9 raw="9"
  body[4]: ExpressionStatement[283,314]
    expression: CallExpression[283,313]
      callee: Identifier[283,289] name="report"
      arguments: ArrayExpression[290,312]
        elements[0]: Identifier[291,294] name="NaN"
        elements[1]: null
        elements[2]: BinaryExpression[298,303] operator="/"
          left: Literal[298,299] value=1 raw="1"
          right: Literal[302,303] value=0 raw="0"
        elements[3]: BinaryExpression[305,311] operator="/"
          left: UnaryExpression[305,307] prefix operator="-"
            argument: Literal[306,307] value=1 raw="1"
          right: Literal[310,311] value=0 raw="0"
  body[5]: ExpressionStatement[315,349]
    expression: CallExpression[315,348]
      callee: Identifier[315,321] name="report"
      arguments: ArrayExpression[322,347]
        elements[0]: Identifier[323,326] name="NaN"
        elements[1]: SpreadElement[328,338]
          argument: ArrayExpression[331,338]
            elements: BinaryExpression[332,337] operator="/"
              left: Literal[332,333] value=1 raw="1"
              right: Literal[336,337] value=0 raw="0"
        elements[2]: BinaryExpression[340,346] operator="/"
          left: UnaryExpression[340,342] prefix operator="-"
            argument: Literal[341,342] value=1 raw="1"
          right: Literal[345,346] value=0 raw="0"
  body[6]: ExpressionStatement[350,401]
    expression: CallExpression[350,400]
      callee: Identifier[350,356] name="report"
      arguments: ArrayExpression[357,399]
        elements[0]: Identifier[358,361] name="NaN"
        elements[1]: BinaryExpression[385,390] operator="/"
          left: Literal[385,386] value=1 raw="1"
          right: Literal[389,390] value=0 raw="0"
        elements[2]: BinaryExpression[392,398] operator="/"
          left: UnaryExpression[392,394] prefix operator="-"
            argument: Literal[393,394] value=1 raw="1"
          right: Literal[397,398] value=0 raw="0"
  body[7]: FunctionDeclaration[402,465]
    id: Identifier[411,417] name="shadow"
    params: Identifier[418,421] name="NaN"
    body: BlockStatement[423,465]
      body: ExpressionStatement[426,463]
        expression: CallExpression[426,462]
          callee: Identifier[426,432] name="report"
          arguments: ArrayExpression[433,461]
            elements[0]: Identifier[434,437] name="NaN"
            elements[1]: BinaryExpression[439,444] operator="/"
              left: Literal[439,440] value=1 raw="1"
              right: Literal[443,444] value=0 raw="0"
            elements[2]: BinaryExpression[446,452] operator="/"
              left: UnaryExpression[446,448] prefix operator="-"
                argument: Literal[447,448] value=1 raw="1"
              right: Literal[451,452] value=0 raw="0"
            elements[3]: BinaryExpression[454,460] operator="/"
              left: Literal[454,455] value=1 raw="1"
              right: UnaryExpression[458,460] prefix operator="-"
                argument: Literal[459,460] value=0 raw="0"
  body[8]: ExpressionStatement[466,476]
    expression: CallExpression[466,475]
      callee: Identifier[466,472] name="shadow"
      arguments: Literal[473,474] value=7 raw="7"
  body[9]: FunctionDeclaration[477,544]
    id: Identifier[486,494] name="replaced"
    params: Identifier[495,501] name="Number"
    body: BlockStatement[503,544]
      body: ExpressionStatement[506,542]
        expression: CallExpression[506,541]
          callee: Identifier[506,512] name="report"
          arguments: ArrayExpression[513,540]
            elements[0]: MemberExpression[514,524]
              object: Identifier[514,520] name="Number"
              property: Identifier[521,524] name="NaN"
            elements[1]: BinaryExpression[526,531] operator="/"
              left: Literal[526,527] value=1 raw="1"
              right: Literal[530,531] value=0 raw="0"
            elements[2]: BinaryExpression[533,539] operator="/"
              left: UnaryExpression[533,535] prefix operator="-"
                argument: Literal[534,535] value=1 raw="1"
              right: Literal[538,539] value=0 raw="0"
  body[10]: ExpressionStatement[545,606]
    expression: CallExpression[545,605]
      callee: Identifier[545,553] name="replaced"
      arguments: ObjectExpression[554,604]
        properties: Property[556,602] kind="get"
          key: Identifier[560,563] name="NaN"
          value: FunctionExpression[563,602]
            body: BlockStatement[566,602]
              body[0]: ExpressionStatement[568,590]
                expression: CallExpression[568,589]
                  callee: MemberExpression[568,579]
                    object: Identifier[568,575] name="console"
                    property: Identifier[576,579] name="log"
                  arguments: Literal[580,588] value="getter" raw="\"getter\""
              body[1]: ReturnStatement[591,600]
                argument: Literal[598,599] value=8 raw="8"
  body[11]: FunctionDeclaration[607,691]
    id: Identifier[616,622] name="pinned"
    body: BlockStatement[625,691]
      body[0]: VariableDeclaration[628,640] kind="var"
        declarations: VariableDeclarator[632,639]
          id: Identifier[632,635] name="NaN"
          init: Literal[638,639] value=5 raw="5"
      body[1]: ExpressionStatement[642,658]
        expression: CallExpression[642,657]
          callee: Identifier[642,646] name="eval"
          arguments: Literal[647,656] value="NaN = 9" raw="\"NaN = 9\""
      body[2]: ExpressionStatement[660,689]
        expression: CallExpression[660,688]
          callee: Identifier[660,666] name="report"
          arguments: ArrayExpression[667,687]
            elements[0]: Identifier[668,671] name="NaN"
            elements[1]: BinaryExpression[673,678] operator="/"
              left: Literal[673,674] value=1 raw="1"
              right: Literal[677,678] value=0 raw="0"
            elements[2]: BinaryExpression[680,686] operator="/"
              left: UnaryExpression[680,682] prefix operator="-"
                argument: Literal[681,682] value=1 raw="1"
              right: Literal[685,686] value=0 raw="0"
  body[12]: ExpressionStatement[692,701]
    expression: CallExpression[692,700]
      callee: Identifier[692,698] name="pinned"
  body[13]: ExpressionStatement[702,753]
    expression: CallExpression[702,752]
      callee: MemberExpression[702,713]
        object: Identifier[702,709] name="console"
        property: Identifier[710,713] name="log"
      arguments[0]: Identifier[714,717] name="NaN"
      arguments[1]: UnaryExpression[719,723] prefix operator="-"
        argument: Identifier[720,723] name="NaN"
      arguments[2]: BinaryExpression[725,733] operator="**"
        left: Identifier[725,728] name="NaN"
        right: Literal[732,733] value=2 raw="2"
      arguments[3]: CallExpression[735,751]
        callee: MemberExpression[735,744]
          object: Identifier[735,741] name="Object"
          property: Identifier[742,744] name="is"
        arguments[0]: UnaryExpression[745,747] prefix operator="-"
          argument: Literal[746,747] value=0 raw="0"
        arguments[1]: Literal[749,750] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function report(values) {
  console.log(
    values.map(
      (value) => Number.isNaN(value) ? "nan" : value ===
        Infinity ? "+inf" : value === -Infinity ? "-inf" : String(value)
    )
      .join()
  );
}
report([NaN, 1 / 0, -1 / 0, 1 / -0, 0 / 0]);
report([NaN, 1 / 0, 0 / 0]);
report([NaN, 1 / 0, -1 / 0, 9]);
report([NaN, , 1 / 0, -1 / 0]);
report([NaN, ...[1 / 0], -1 / 0]);
report([NaN, 1 / 0, -1 / 0]);
function shadow(NaN) {
  report([NaN, 1 / 0, -1 / 0, 1 / -0]);
}
shadow(7);
function replaced(Number) {
  report([Number.NaN, 1 / 0, -1 / 0]);
}
replaced({
  get NaN() {
    console.log("getter");
    return 8;
  },
});
function pinned() {
  var NaN = 5;
  eval("NaN = 9");
  report([NaN, 1 / 0, -1 / 0]);
}
pinned();
console.log(NaN, -NaN, NaN ** 2, Object.is(-0, 0));
```

## prints {"mode":"minify"}: code

```
function report(values){console.log(values.map(value=>Number.isNaN(value)?"nan":value===Infinity?"+inf":value===-Infinity?"-inf":String(value)).join())}report([NaN,1/0,-1/0,1/-0,0/0]);report([NaN,1/0,0/0]);report([NaN,1/0,-1/0,9]);report([NaN,,1/0,-1/0]);report([NaN,...[1/0],-1/0]);report([NaN,1/0,-1/0]);function shadow(NaN){report([NaN,1/0,-1/0,1/-0])}shadow(7);function replaced(Number){report([Number.NaN,1/0,-1/0])}replaced({get NaN(){console.log("getter");return 8}});function pinned(){var NaN=5;eval("NaN = 9");report([NaN,1/0,-1/0])}pinned();console.log(NaN,-NaN,NaN**2,Object.is(-0,0));
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"ecma":2020}: code

```
function report(values){console.log(values.map(value=>Number.isNaN(value)?`nan`:value===1/0?`+inf`:value===-1/0?`-inf`:String(value)).join())}report([0/0,1/0,-1/0,-1/0,0/0]),report([NaN,1/0,0/0]),report([NaN,1/0,-1/0,9]),report([NaN,,1/0,-1/0]),report([NaN,1/0,-1/0]),report([NaN,/*! keep nonfinite */1/0,-1/0]);function shadow(NaN){report([NaN,1/0,-1/0,1/-0])}shadow(7);function replaced(Number){report([Number.NaN,1/0,-1/0])}replaced({get NaN(){return console.log(`getter`),8}});function pinned(){var NaN=5;eval(`NaN = 9`),report([NaN,1/0,-1/0])}pinned(),console.log(NaN,0/0,0/0,Object.is(-0,0));
```

## prints {"mode":"minify","compress":{"evaluate":false},"mangle":false,"module":false,"ecma":2020}: code

```
function report(values){console.log(values.map(value=>Number.isNaN(value)?`nan`:value===1/0?`+inf`:value===-1/0?`-inf`:String(value)).join())}report([0/0,1/0,-1/0,-1/0,0/0]),report([NaN,1/0,0/0]),report([NaN,1/0,-1/0,9]),report([NaN,,1/0,-1/0]),report([NaN,1/0,-1/0]),report([NaN,/*! keep nonfinite */1/0,-1/0]);function shadow(NaN){report([NaN,1/0,-1/0,1/-0])}shadow(7);function replaced(Number){report([Number.NaN,1/0,-1/0])}replaced({get NaN(){return console.log(`getter`),8}});function pinned(){var NaN=5;eval(`NaN = 9`),report([NaN,1/0,-1/0])}pinned(),console.log(NaN,0/0,0/0,Object.is(-0,0));
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"ecma":2020,"format":{"keepNumbers":true}}: code

```
function report(values){console.log(values.map(value=>Number.isNaN(value)?`nan`:value===1/0?`+inf`:value===-1/0?`-inf`:String(value)).join())}report([NaN,1/0,-1/0,1/-0,0/0]),report([NaN,1/0,0/0]),report([NaN,1/0,-1/0,9]),report([NaN,,1/0,-1/0]),report([NaN,1/0,-1/0]),report([NaN,/*! keep nonfinite */1/0,-1/0]);function shadow(NaN){report([NaN,1/0,-1/0,1/-0])}shadow(7);function replaced(Number){report([Number.NaN,1/0,-1/0])}replaced({get NaN(){return console.log(`getter`),8}});function pinned(){var NaN=5;eval(`NaN = 9`),report([NaN,1/0,-1/0])}pinned(),console.log(NaN,0/0,0/0,Object.is(-0,0));
```

## prints {"mode":"copy"}: code

```
function report(values) {
	console.log(values.map(value => Number.isNaN(value) ? "nan" : value === Infinity ? "+inf" : value === -Infinity ? "-inf" : String(value)).join());
}
report([NaN, 1 / 0, -1 / 0, 1 / -0, 0 / 0]);
report([NaN, 1 / 0, 0 / 0]);
report([NaN, 1 / 0, -1 / 0, 9]);
report([NaN, , 1 / 0, -1 / 0]);
report([NaN, ...[1 / 0], -1 / 0]);
report([NaN, /*! keep nonfinite */ 1 / 0, -1 / 0]);
function shadow(NaN) {
	report([NaN, 1 / 0, -1 / 0, 1 / -0]);
}
shadow(7);
function replaced(Number) {
	report([Number.NaN, 1 / 0, -1 / 0]);
}
replaced({ get NaN() { console.log("getter"); return 8; } });
function pinned() {
	var NaN = 5;
	eval("NaN = 9");
	report([NaN, 1 / 0, -1 / 0]);
}
pinned();
console.log(NaN, -NaN, NaN ** 2, Object.is(-0, 0));

```

## prints {"mode":"minify","compress":{"defaults":false,"collapse_vars":true,"hoist_props":true,"reduce_vars":true,"toplevel":true,"unused":true},"mangle":false,"module":false,"ecma":2020}: code

```
function report(values){console.log(values.map(value=>Number.isNaN(value)?`nan`:value===1/0?`+inf`:value===-1/0?`-inf`:String(value)).join())}report([0/0,1/0,-1/0,-1/0,0/0]);report([NaN,1/0,0/0]);report([NaN,1/0,-1/0,9]);report([NaN,,1/0,-1/0]);report([NaN,1/0,-1/0]);report([NaN,/*! keep nonfinite */1/0,-1/0]);function shadow(NaN){report([NaN,1/0,-1/0,1/-0])}shadow(7);function replaced(Number){report([Number.NaN,1/0,-1/0])}replaced({get NaN(){console.log(`getter`);return 8}});function pinned(){var NaN=5;eval(`NaN = 9`);report([NaN,1/0,-1/0])}pinned();console.log(NaN,0/0,0/0,Object.is(-0,0));
```

## prints {"mode":"minify","compress":{"evaluate":false,"hoist_props":false},"mangle":false,"module":false,"ecma":2020}: code

```
function report(values){console.log(values.map(value=>Number.isNaN(value)?`nan`:value===1/0?`+inf`:value===-1/0?`-inf`:String(value)).join())}report([0/0,1/0,-1/0,-1/0,0/0]),report([NaN,1/0,0/0]),report([NaN,1/0,-1/0,9]),report([NaN,,1/0,-1/0]),report([NaN,1/0,-1/0]),report([NaN,/*! keep nonfinite */1/0,-1/0]);function shadow(NaN){report([NaN,1/0,-1/0,1/-0])}shadow(7);function replaced(Number){report([Number.NaN,1/0,-1/0])}replaced({get NaN(){return console.log(`getter`),8}});function pinned(){var NaN=5;eval(`NaN = 9`),report([NaN,1/0,-1/0])}pinned(),console.log(NaN,0/0,0/0,Object.is(-0,0));
```
