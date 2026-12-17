## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] return[15,21] [[22,23] ([23,24] function[24,32] ([33,34] )[34,35] {[36,37] name[38,39] ([39,40] )[40,41] }[42,43] )[43,44] ([44,45] )[45,46] ,[46,47] ([48,49] function[49,57] ([58,59] )[59,60] {[61,62] return[63,69] }[70,71] )[71,72] ([72,73] )[73,74] ,[74,75] ([76,77] function[77,85] ([86,87] )[87,88] {[89,90] return[91,97] new[98,101] .[101,102] name[102,108] }[109,110] )[110,111] ([111,112] )[112,113] ,[113,114] ([115,116] function[116,124] ([125,126] )[126,127] {[128,129] return[130,136] class[137,142] {[143,144] }[144,145] }[146,147] )[147,148] ([148,149] )[149,150] ,[150,151] ([152,153] function[153,161] name[162,163] ([163,164] )[164,165] {[166,167] return[168,174] function[175,183] ([184,185] )[185,186] {[187,188] return[189,195] num[196,197] }[198,199] }[200,201] )[201,202] ([202,203] )[203,204] ,[204,205] ([206,207] function[207,215] name[216,217] ([217,218] )[218,219] {[220,221] return[222,228] function[229,237] ([238,239] )[239,240] {[241,242] return[243,249] name[250,251] }[252,253] }[254,255] )[255,256] ([256,257] )[257,258] ,[258,259] ([260,261] function[261,269] ([270,271] )[271,272] {[273,274] return[275,281] function[282,290] ([291,292] )[292,293] {[294,295] return[296,302] num[303,304] }[305,306] }[307,308] )[308,309] ([309,310] )[310,311] ][311,312] }[313,314] class[315,320] name[321,322] extends[323,330] name[331,332] {[333,334] name[335,336] ([336,337] )[337,338] {[339,340] return[341,347] ([348,349] ([349,350] )[350,351] =>[352,354] super[355,360] .[360,361] name[361,362] ([362,363] )[363,364] )[364,365] ([365,366] )[366,367] }[368,369] }[370,371] function[372,380] name[381,382] ([382,383] name[383,384] ,[384,385] name[386,387] )[387,388] {[389,390] throw[391,396] ([397,398] ([398,399] )[399,400] =>[401,403] name[404,405] +/-[406,407] name[408,409] )[409,410] ([410,411] )[411,412] }[413,414] function[415,423] name[424,425] ([425,426] name[426,427] ,[427,428] name[429,430] )[430,431] {[432,433] var[434,437] name[438,439] =[440,441] ([442,443] ([443,444] )[444,445] =>[446,448] name[449,450] %[451,452] name[453,454] )[454,455] ([455,456] )[456,457] ;[457,458] name[459,460] ([460,461] name[461,462] )[462,463] ;[463,464] name[465,466] ([466,467] name[467,468] )[468,469] }[470,471] end=471
```

## parses: tree

```
Program[0,471] sourceType="module"
  body[0]: FunctionDeclaration[0,314]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,314]
      body: ReturnStatement[15,312]
        argument: ArrayExpression[22,312]
          elements[0]: CallExpression[23,46]
            callee: FunctionExpression[24,43]
              body: BlockStatement[36,43]
                body: ExpressionStatement[38,41]
                  expression: CallExpression[38,41]
                    callee: Identifier[38,39] name="g"
          elements[1]: CallExpression[48,74]
            callee: FunctionExpression[49,71]
              body: BlockStatement[61,71]
                body: ReturnStatement[63,69]
          elements[2]: CallExpression[76,113]
            callee: FunctionExpression[77,110]
              body: BlockStatement[89,110]
                body: ReturnStatement[91,108]
                  argument: MetaProperty[98,108]
                    meta: Identifier[98,101] name="new"
                    property: Identifier[102,108] name="target"
          elements[3]: CallExpression[115,150]
            callee: FunctionExpression[116,147]
              body: BlockStatement[128,147]
                body: ReturnStatement[130,145]
                  argument: ClassExpression[137,145]
                    body: ClassBody[143,145]
          elements[4]: CallExpression[152,204]
            callee: FunctionExpression[153,201]
              id: Identifier[162,163] name="n"
              body: BlockStatement[166,201]
                body: ReturnStatement[168,199]
                  argument: FunctionExpression[175,199]
                    body: BlockStatement[187,199]
                      body: ReturnStatement[189,197]
                        argument: Literal[196,197] value=1 raw="1"
          elements[5]: CallExpression[206,258]
            callee: FunctionExpression[207,255]
              id: Identifier[216,217] name="n"
              body: BlockStatement[220,255]
                body: ReturnStatement[222,253]
                  argument: FunctionExpression[229,253]
                    body: BlockStatement[241,253]
                      body: ReturnStatement[243,251]
                        argument: Identifier[250,251] name="n"
          elements[6]: CallExpression[260,311]
            callee: FunctionExpression[261,308]
              body: BlockStatement[273,308]
                body: ReturnStatement[275,306]
                  argument: FunctionExpression[282,306]
                    body: BlockStatement[294,306]
                      body: ReturnStatement[296,304]
                        argument: Literal[303,304] value=1 raw="1"
  body[1]: ClassDeclaration[315,371]
    id: Identifier[321,322] name="A"
    superClass: Identifier[331,332] name="B"
    body: ClassBody[333,371]
      body: MethodDefinition[335,369] kind="method"
        key: Identifier[335,336] name="m"
        value: FunctionExpression[336,369]
          body: BlockStatement[339,369]
            body: ReturnStatement[341,367]
              argument: CallExpression[348,367]
                callee: ArrowFunctionExpression[349,364] expression
                  body: CallExpression[355,364]
                    callee: MemberExpression[355,362]
                      object: Super[355,360]
                      property: Identifier[361,362] name="m"
  body[2]: FunctionDeclaration[372,414]
    id: Identifier[381,382] name="h"
    params[0]: Identifier[383,384] name="a"
    params[1]: Identifier[386,387] name="b"
    body: BlockStatement[389,414]
      body: ThrowStatement[391,412]
        argument: CallExpression[397,412]
          callee: ArrowFunctionExpression[398,409] expression
            body: BinaryExpression[404,409] operator="+"
              left: Identifier[404,405] name="a"
              right: Identifier[408,409] name="b"
  body[3]: FunctionDeclaration[415,471]
    id: Identifier[424,425] name="k"
    params[0]: Identifier[426,427] name="a"
    params[1]: Identifier[429,430] name="b"
    body: BlockStatement[432,471]
      body[0]: VariableDeclaration[434,458] kind="var"
        declarations: VariableDeclarator[438,457]
          id: Identifier[438,439] name="v"
          init: CallExpression[442,457]
            callee: ArrowFunctionExpression[443,454] expression
              body: BinaryExpression[449,454] operator="%"
                left: Identifier[449,450] name="a"
                right: Identifier[453,454] name="b"
      body[1]: ExpressionStatement[459,464]
        expression: CallExpression[459,463]
          callee: Identifier[459,460] name="g"
          arguments: Identifier[461,462] name="v"
      body[2]: ExpressionStatement[465,469]
        expression: CallExpression[465,469]
          callee: Identifier[465,466] name="g"
          arguments: Identifier[467,468] name="v"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return [
    function () {
      g();
    }(),
    function () {
      return;
    }(),
    function () {
      return new.target;
    }(),
    function () {
      return class {};
    }(),
    function n() {
      return function () {
        return 1;
      };
    }(),
    function n() {
      return function () {
        return n;
      };
    }(),
    function () {
      return function () {
        return 1;
      };
    }()
  ];
}
class A extends B {
  m() {
    return (() => super.m())();
  }
}
function h(a, b) {
  throw (() => a + b)();
}
function k(a, b) {
  var v = (() => a % b)();
  g(v);
  g(v);
}
```

## prints {"mode":"minify"}: code

```
function f(){return[function(){g()}(),function(){return}(),function(){return new.target}(),function(){return class{}}(),function n(){return function(){return 1}}(),function n(){return function(){return n}}(),function(){return function(){return 1}}()]}class A extends B{m(){return(()=>super.m())()}}function h(a,b){throw(()=>a+b)()}function k(a,b){var v=(()=>a%b)();g(v);g(v)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){return[void g(),void 0,function(){return new.target}(),class{},function(){return 1},function n(){return function(){return n}}(),function(){return 1}]}class A extends B{m(){return super.m()}}function h(n,t){throw n+t}function k(n,t){var r=n%t;g(r),g(r)}
```

## prints {"mode":"copy"}: code

```
function f() { return [(function () { g() })(), (function () { return })(), (function () { return new.target })(), (function () { return class {} })(), (function n() { return function () { return 1 } })(), (function n() { return function () { return n } })(), (function () { return function () { return 1 } })()] } class A extends B { m() { return (() => super.m())() } } function h(a, b) { throw (() => a + b)() } function k(a, b) { var v = (() => a % b)(); g(v); g(v) }
```
