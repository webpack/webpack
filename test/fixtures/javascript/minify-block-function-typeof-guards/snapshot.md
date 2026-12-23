## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] typeof[12,18] name[19,26] )[26,27] ;[27,28] for[29,32] ([33,34] name[34,37] name[38,39] =[40,41] num[42,43] ;[43,44] name[45,46] </>/<=/>=[47,48] num[49,50] ;[50,51] name[52,53] ++/--[53,55] )[55,56] {[57,58] if[61,63] ([64,65] typeof[65,71] name[72,79] ==/!=/===/!==[80,83] string[84,94|85,93]="function" )[94,95] break[96,101] ;[101,102] function[105,113] name[114,121] ([121,122] )[122,123] {[124,125] }[125,126] }[127,128] name[129,136] .[136,137] name[137,140] ([140,141] typeof[141,147] name[148,155] )[155,156] ;[156,157] {[158,159] function[162,170] name[171,178] ([178,179] )[179,180] {[181,182] }[182,183] name[186,193] =[194,195] num[196,197] ;[197,198] name[201,208] .[208,209] name[209,212] ([212,213] typeof[213,219] name[220,227] ==/!=/===/!==[228,231] string[232,242|233,241]="function" )[242,243] ;[243,244] }[245,246] {[247,248] function[251,259] name[260,269] ([269,270] )[270,271] {[272,273] }[273,274] name[277,281] ([281,282] string[282,297|283,296]="evaluated = 1" )[297,298] ;[298,299] name[302,309] .[309,310] name[310,313] ([313,314] typeof[314,320] name[321,330] ==/!=/===/!==[331,334] string[335,345|336,344]="function" )[345,346] ;[346,347] }[348,349] {[350,351] function[354,362] name[363,368] ([368,369] )[369,370] {[371,372] }[372,373] try[376,379] {[380,381] {[386,387] if[388,390] ([391,392] typeof[392,398] name[399,404] ==/!=/===/!==[405,408] string[409,419|410,418]="function" )[419,420] name[421,428] .[428,429] name[429,432] ([432,433] string[433,440|434,439]="wrong" )[440,441] ;[441,442] name[443,446] name[447,452] ;[452,453] }[454,455] }[458,459] catch[460,465] ([466,467] name[467,472] )[472,473] {[474,475] name[476,483] .[483,484] name[484,487] ([487,488] name[488,493] .[493,494] name[494,498] )[498,499] ;[499,500] }[501,502] }[503,504] function[505,513] name[514,522] ([522,523] name[523,528] =[529,530] typeof[531,537] name[538,544] )[544,545] {[546,547] function[548,556] name[557,563] ([563,564] )[564,565] {[566,567] }[567,568] return[569,575] name[576,581] ;[581,582] }[583,584] name[585,592] .[592,593] name[593,596] ([596,597] name[597,605] ([605,606] )[606,607] )[607,608] ;[608,609] end=610
```

## parses: tree

```
Program[0,610] sourceType="module"
  body[0]: ExpressionStatement[0,28]
    expression: CallExpression[0,27]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: UnaryExpression[12,26] prefix operator="typeof"
        argument: Identifier[19,26] name="outside"
  body[1]: ForStatement[29,128]
    init: VariableDeclaration[34,43] kind="let"
      declarations: VariableDeclarator[38,43]
        id: Identifier[38,39] name="i"
        init: Literal[42,43] value=0 raw="0"
    test: BinaryExpression[45,50] operator="<"
      left: Identifier[45,46] name="i"
      right: Literal[49,50] value=1 raw="1"
    update: UpdateExpression[52,55] operator="++"
      argument: Identifier[52,53] name="i"
    body: BlockStatement[57,128]
      body[0]: IfStatement[61,102]
        test: BinaryExpression[65,94] operator="==="
          left: UnaryExpression[65,79] prefix operator="typeof"
            argument: Identifier[72,79] name="outside"
          right: Literal[84,94] value="function" raw="\"function\""
        consequent: BreakStatement[96,102]
      body[1]: FunctionDeclaration[105,126]
        id: Identifier[114,121] name="outside"
        body: BlockStatement[124,126]
  body[2]: ExpressionStatement[129,157]
    expression: CallExpression[129,156]
      callee: MemberExpression[129,140]
        object: Identifier[129,136] name="console"
        property: Identifier[137,140] name="log"
      arguments: UnaryExpression[141,155] prefix operator="typeof"
        argument: Identifier[148,155] name="outside"
  body[3]: BlockStatement[158,246]
    body[0]: FunctionDeclaration[162,183]
      id: Identifier[171,178] name="changed"
      body: BlockStatement[181,183]
    body[1]: ExpressionStatement[186,198]
      expression: AssignmentExpression[186,197] operator="="
        left: Identifier[186,193] name="changed"
        right: Literal[196,197] value=1 raw="1"
    body[2]: ExpressionStatement[201,244]
      expression: CallExpression[201,243]
        callee: MemberExpression[201,212]
          object: Identifier[201,208] name="console"
          property: Identifier[209,212] name="log"
        arguments: BinaryExpression[213,242] operator="==="
          left: UnaryExpression[213,227] prefix operator="typeof"
            argument: Identifier[220,227] name="changed"
          right: Literal[232,242] value="function" raw="\"function\""
  body[4]: BlockStatement[247,349]
    body[0]: FunctionDeclaration[251,274]
      id: Identifier[260,269] name="evaluated"
      body: BlockStatement[272,274]
    body[1]: ExpressionStatement[277,299]
      expression: CallExpression[277,298]
        callee: Identifier[277,281] name="eval"
        arguments: Literal[282,297] value="evaluated = 1" raw="\"evaluated = 1\""
    body[2]: ExpressionStatement[302,347]
      expression: CallExpression[302,346]
        callee: MemberExpression[302,313]
          object: Identifier[302,309] name="console"
          property: Identifier[310,313] name="log"
        arguments: BinaryExpression[314,345] operator="==="
          left: UnaryExpression[314,330] prefix operator="typeof"
            argument: Identifier[321,330] name="evaluated"
          right: Literal[335,345] value="function" raw="\"function\""
  body[5]: BlockStatement[350,504]
    body[0]: FunctionDeclaration[354,373]
      id: Identifier[363,368] name="outer"
      body: BlockStatement[371,373]
    body[1]: TryStatement[376,502]
      block: BlockStatement[380,459]
        body: BlockStatement[386,455]
          body[0]: IfStatement[388,442]
            test: BinaryExpression[392,419] operator="==="
              left: UnaryExpression[392,404] prefix operator="typeof"
                argument: Identifier[399,404] name="outer"
              right: Literal[409,419] value="function" raw="\"function\""
            consequent: ExpressionStatement[421,442]
              expression: CallExpression[421,441]
                callee: MemberExpression[421,432]
                  object: Identifier[421,428] name="console"
                  property: Identifier[429,432] name="log"
                arguments: Literal[433,440] value="wrong" raw="\"wrong\""
          body[1]: VariableDeclaration[443,453] kind="let"
            declarations: VariableDeclarator[447,452]
              id: Identifier[447,452] name="outer"
      handler: CatchClause[460,502]
        param: Identifier[467,472] name="error"
        body: BlockStatement[474,502]
          body: ExpressionStatement[476,500]
            expression: CallExpression[476,499]
              callee: MemberExpression[476,487]
                object: Identifier[476,483] name="console"
                property: Identifier[484,487] name="log"
              arguments: MemberExpression[488,498]
                object: Identifier[488,493] name="error"
                property: Identifier[494,498] name="name"
  body[6]: FunctionDeclaration[505,584]
    id: Identifier[514,522] name="defaults"
    params: AssignmentPattern[523,544]
      left: Identifier[523,528] name="value"
      right: UnaryExpression[531,544] prefix operator="typeof"
        argument: Identifier[538,544] name="hidden"
    body: BlockStatement[546,584]
      body[0]: FunctionDeclaration[548,568]
        id: Identifier[557,563] name="hidden"
        body: BlockStatement[566,568]
      body[1]: ReturnStatement[569,582]
        argument: Identifier[576,581] name="value"
  body[7]: ExpressionStatement[585,609]
    expression: CallExpression[585,608]
      callee: MemberExpression[585,596]
        object: Identifier[585,592] name="console"
        property: Identifier[593,596] name="log"
      arguments: CallExpression[597,607]
        callee: Identifier[597,605] name="defaults"
```

## prints {"mode":"beautify"}: code

```
console.log(typeof outside);
for (let i = 0; i < 1; i++) {
  if (typeof outside === "function") break;
  function outside() {}
}
console.log(typeof outside);
{
  function changed() {}
  changed = 1;
  console.log(typeof changed === "function");
}
{
  function evaluated() {}
  eval("evaluated = 1");
  console.log(typeof evaluated === "function");
}
{
  function outer() {}
  try {
    {
      if (typeof outer === "function") console.log("wrong");
      let outer;
    }
  } catch (error) {
    console.log(error.name);
  }
}
function defaults(value = typeof hidden) {
  function hidden() {}
  return value;
}
console.log(defaults());
```

## prints {"mode":"minify"}: code

```
console.log(typeof outside);for(let i=0;i<1;i++){if(typeof outside==="function")break;function outside(){}}console.log(typeof outside);{function changed(){}changed=1;console.log(typeof changed==="function")}{function evaluated(){}eval("evaluated = 1");console.log(typeof evaluated==="function")}{function outer(){}try{{if(typeof outer==="function")console.log("wrong");let outer}}catch(error){console.log(error.name)}}function defaults(value=typeof hidden){function hidden(){}return value}console.log(defaults());
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
console.log(typeof outside);for(let o=0;o<1;o++){if(`function`==typeof outside)break;function outside(){}}console.log(typeof outside);{function changed(){}changed=1,console.log(`function`==typeof changed)}{function evaluated(){}eval(`evaluated = 1`),console.log(`function`==typeof evaluated)}{function outer(){}try{{`function`==typeof e&&console.log(`wrong`);let e}}catch(n){console.log(n.name)}}function defaults(o=typeof hidden){return o}console.log(defaults());
```

## prints {"mode":"copy"}: code

```
console.log(typeof outside);
for (let i = 0; i < 1; i++) {
  if (typeof outside === "function") break;
  function outside() {}
}
console.log(typeof outside);
{
  function changed() {}
  changed = 1;
  console.log(typeof changed === "function");
}
{
  function evaluated() {}
  eval("evaluated = 1");
  console.log(typeof evaluated === "function");
}
{
  function outer() {}
  try {
    { if (typeof outer === "function") console.log("wrong"); let outer; }
  } catch (error) { console.log(error.name); }
}
function defaults(value = typeof hidden) { function hidden() {} return value; }
console.log(defaults());

```

## prints {"mode":"minify","compress":{"ecma":2020},"mangle":true,"module":false,"ecma":2020}: code

```
console.log(typeof outside);for(let o=0;o<1;o++){if(`function`==typeof outside)break;function outside(){}}console.log(typeof outside);{function changed(){}changed=1,console.log(`function`==typeof changed)}{function evaluated(){}eval(`evaluated = 1`),console.log(`function`==typeof evaluated)}{function outer(){}try{{`function`==typeof e&&console.log(`wrong`);let e}}catch(n){console.log(n.name)}}function defaults(o=typeof hidden){return o}console.log(defaults());
```
