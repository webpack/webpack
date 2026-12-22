## tokenizes: tokens

```
function[0,8] name[9,11] ([11,12] )[12,13] {[14,15] var[28,31] name[32,33] ;[33,34] name[47,48] =[49,50] typeof[51,57] name[58,59] ==/!=/===/!==[60,63] string[64,74|65,73]="function" ?[75,76] name[77,78] ([78,79] )[79,80] :[81,82] name[83,84] ;[84,85] return[98,104] name[105,106] ==/!=/===/!==[107,110] name[111,120] &&[121,123] name[124,125] ([125,126] )[126,127] ;[127,128] }[137,138] function[147,155] name[156,158] ([158,159] name[159,160] )[160,161] {[162,163] var[176,179] name[180,181] ;[181,182] name[195,196] =[197,198] name[199,200] ([200,201] )[201,202] ;[202,203] name[216,217] =[218,219] typeof[220,226] name[227,228] ==/!=/===/!==[229,232] string[233,243|234,242]="function" ?[244,245] name[246,247] ([247,248] )[248,249] :[250,251] name[252,253] ;[253,254] return[267,273] string[274,282|275,281]="stirng" ==/!=/===/!==[283,285] typeof[286,292] name[293,294] &&[295,297] name[298,299] ([299,300] )[300,301] ;[301,302] }[311,312] function[321,329] name[330,332] ([332,333] name[333,334] )[334,335] {[336,337] var[350,353] name[354,355] ;[355,356] name[369,370] =[371,372] name[373,374] ([374,375] name[375,376] /[377,378] num[379,380] )[380,381] ;[381,382] if[395,397] ([398,399] name[399,400] </>/<=/>=[401,402] num[403,404] )[404,405] {[406,407] name[424,425] ++/--[425,427] ;[427,428] ++/--[445,447] name[447,448] ;[448,449] return[466,472] name[473,474] /[475,476] num[477,478] ;[478,479] }[492,493] }[502,503] function[512,520] name[521,523] ([523,524] name[524,525] )[525,526] {[527,528] var[541,544] name[545,546] ;[546,547] name[560,561] =[562,563] name[564,565] ([565,566] name[566,567] /[568,569] num[570,571] )[571,572] ;[572,573] if[586,588] ([589,590] name[590,591] </>/<=/>=[592,593] num[594,595] )[595,596] {[597,598] name[615,616] ++/--[616,618] ;[618,619] name[636,637] ++/--[637,639] ;[639,640] return[657,663] name[664,665] /[666,667] num[668,669] ;[669,670] }[683,684] }[693,694] end=695
```

## parses: tree

```
Program[0,695] sourceType="module"
  body[0]: FunctionDeclaration[0,138]
    id: Identifier[9,11] name="f1"
    body: BlockStatement[14,138]
      body[0]: VariableDeclaration[28,34] kind="var"
        declarations: VariableDeclarator[32,33]
          id: Identifier[32,33] name="a"
      body[1]: ExpressionStatement[47,85]
        expression: AssignmentExpression[47,84] operator="="
          left: Identifier[47,48] name="a"
          right: ConditionalExpression[51,84]
            test: BinaryExpression[51,74] operator="==="
              left: UnaryExpression[51,59] prefix operator="typeof"
                argument: Identifier[58,59] name="b"
              right: Literal[64,74] value="function" raw="'function'"
            consequent: CallExpression[77,80]
              callee: Identifier[77,78] name="b"
            alternate: Identifier[83,84] name="b"
      body[2]: ReturnStatement[98,128]
        argument: LogicalExpression[105,127] operator="&&"
          left: BinaryExpression[105,120] operator="!=="
            left: Identifier[105,106] name="a"
            right: Identifier[111,120] name="undefined"
          right: CallExpression[124,127]
            callee: Identifier[124,125] name="c"
  body[1]: FunctionDeclaration[147,312]
    id: Identifier[156,158] name="f2"
    params: Identifier[159,160] name="b"
    body: BlockStatement[162,312]
      body[0]: VariableDeclaration[176,182] kind="var"
        declarations: VariableDeclarator[180,181]
          id: Identifier[180,181] name="a"
      body[1]: ExpressionStatement[195,203]
        expression: AssignmentExpression[195,202] operator="="
          left: Identifier[195,196] name="b"
          right: CallExpression[199,202]
            callee: Identifier[199,200] name="c"
      body[2]: ExpressionStatement[216,254]
        expression: AssignmentExpression[216,253] operator="="
          left: Identifier[216,217] name="a"
          right: ConditionalExpression[220,253]
            test: BinaryExpression[220,243] operator="==="
              left: UnaryExpression[220,228] prefix operator="typeof"
                argument: Identifier[227,228] name="b"
              right: Literal[233,243] value="function" raw="'function'"
            consequent: CallExpression[246,249]
              callee: Identifier[246,247] name="b"
            alternate: Identifier[252,253] name="b"
      body[3]: ReturnStatement[267,302]
        argument: LogicalExpression[274,301] operator="&&"
          left: BinaryExpression[274,294] operator="=="
            left: Literal[274,282] value="stirng" raw="'stirng'"
            right: UnaryExpression[286,294] prefix operator="typeof"
              argument: Identifier[293,294] name="a"
          right: CallExpression[298,301]
            callee: Identifier[298,299] name="d"
  body[2]: FunctionDeclaration[321,503]
    id: Identifier[330,332] name="f3"
    params: Identifier[333,334] name="c"
    body: BlockStatement[336,503]
      body[0]: VariableDeclaration[350,356] kind="var"
        declarations: VariableDeclarator[354,355]
          id: Identifier[354,355] name="a"
      body[1]: ExpressionStatement[369,382]
        expression: AssignmentExpression[369,381] operator="="
          left: Identifier[369,370] name="a"
          right: CallExpression[373,381]
            callee: Identifier[373,374] name="b"
            arguments: BinaryExpression[375,380] operator="/"
              left: Identifier[375,376] name="a"
              right: Literal[379,380] value=2 raw="2"
      body[2]: IfStatement[395,493]
        test: BinaryExpression[399,404] operator="<"
          left: Identifier[399,400] name="a"
          right: Literal[403,404] value=0 raw="0"
        consequent: BlockStatement[406,493]
          body[0]: ExpressionStatement[424,428]
            expression: UpdateExpression[424,427] operator="++"
              argument: Identifier[424,425] name="a"
          body[1]: ExpressionStatement[445,449]
            expression: UpdateExpression[445,448] prefix operator="++"
              argument: Identifier[447,448] name="c"
          body[2]: ReturnStatement[466,479]
            argument: BinaryExpression[473,478] operator="/"
              left: Identifier[473,474] name="c"
              right: Literal[477,478] value=2 raw="2"
  body[3]: FunctionDeclaration[512,694]
    id: Identifier[521,523] name="f4"
    params: Identifier[524,525] name="c"
    body: BlockStatement[527,694]
      body[0]: VariableDeclaration[541,547] kind="var"
        declarations: VariableDeclarator[545,546]
          id: Identifier[545,546] name="a"
      body[1]: ExpressionStatement[560,573]
        expression: AssignmentExpression[560,572] operator="="
          left: Identifier[560,561] name="a"
          right: CallExpression[564,572]
            callee: Identifier[564,565] name="b"
            arguments: BinaryExpression[566,571] operator="/"
              left: Identifier[566,567] name="a"
              right: Literal[570,571] value=2 raw="2"
      body[2]: IfStatement[586,684]
        test: BinaryExpression[590,595] operator="<"
          left: Identifier[590,591] name="a"
          right: Literal[594,595] value=0 raw="0"
        consequent: BlockStatement[597,684]
          body[0]: ExpressionStatement[615,619]
            expression: UpdateExpression[615,618] operator="++"
              argument: Identifier[615,616] name="a"
          body[1]: ExpressionStatement[636,640]
            expression: UpdateExpression[636,639] operator="++"
              argument: Identifier[636,637] name="c"
          body[2]: ReturnStatement[657,670]
            argument: BinaryExpression[664,669] operator="/"
              left: Identifier[664,665] name="c"
              right: Literal[668,669] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f1() {
  var a;
  a = typeof b === "function" ? b() : b;
  return a !== undefined && c();
}
function f2(b) {
  var a;
  b = c();
  a = typeof b === "function" ? b() : b;
  return "stirng" == typeof a && d();
}
function f3(c) {
  var a;
  a = b(a / 2);
  if (a < 0) {
    a++;
    ++c;
    return c / 2;
  }
}
function f4(c) {
  var a;
  a = b(a / 2);
  if (a < 0) {
    a++;
    c++;
    return c / 2;
  }
}
```

## prints {"mode":"minify"}: code

```
function f1(){var a;a=typeof b==="function"?b():b;return a!==undefined&&c()}function f2(b){var a;b=c();a=typeof b==="function"?b():b;return"stirng"==typeof a&&d()}function f3(c){var a;a=b(a/2);if(a<0){a++;++c;return c/2}}function f4(c){var a;a=b(a/2);if(a<0){a++;c++;return c/2}}
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020,"mode":"minify"}: code

```
function f1(){return(`function`==typeof b?b():b)!==void 0&&c()}function f2(n){return`function`==typeof(n=c())&&n(),!1}function f3(n){var f=b(f/2);if(f<0)return f++,++n,n/2}function f4(n){var f=b(f/2);if(f<0)return f++,n++,n/2}
```

## prints {"mode":"copy"}: code

```
function f1() {
            var a;
            a = typeof b === 'function' ? b() : b;
            return a !== undefined && c();
        }
        function f2(b) {
            var a;
            b = c();
            a = typeof b === 'function' ? b() : b;
            return 'stirng' == typeof a && d();
        }
        function f3(c) {
            var a;
            a = b(a / 2);
            if (a < 0) {
                a++;
                ++c;
                return c / 2;
            }
        }
        function f4(c) {
            var a;
            a = b(a / 2);
            if (a < 0) {
                a++;
                c++;
                return c / 2;
            }
        }

```

## prints {"mode":"minify","compress":{"defaults":false,"collapse_vars":true,"sequences":true,"side_effects":true,"unused":true},"mangle":false}: code

```
function f1(){return("function"==typeof b?b():b)!==void 0&&c()}function f2(b){return"function"==typeof(b=c())?b():b,!1}function f3(c){var a=b(a/2);if(a<0)return a++,++c,c/2}function f4(c){var a=b(a/2);if(a<0)return a++,c++,c/2}
```
