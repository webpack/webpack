## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[16,17] var[18,21] name[22,25] =[26,27] num[28,38] ,[38,39] name[40,43] =[44,45] name[46,49] +/-[50,51] num[52,53] ,[53,54] name[55,56] =[57,58] string[59,62|60,61]="a" +/-[63,64] string[65,68|66,67]="b" ,[68,69] name[70,71] =[72,73] name[74,75] +/-[76,77] string[78,81|79,80]="c" ,[81,82] name[83,84] =[85,86] !/~[87,88] num[88,89] ,[89,90] name[91,92] =[93,94] typeof[95,101] name[102,103] +/-[104,105] string[106,109|107,108]="y" ;[109,110] name[111,114] name[115,116] =[117,118] void[119,123] num[124,125] ;[125,126] var[127,130] name[131,132] =[133,134] name[135,144] ;[144,145] name[146,147] =[148,149] num[150,151] ;[151,152] var[153,156] name[157,158] =[159,160] function[161,169] name[170,171] ([171,172] )[172,173] {[173,174] }[174,175] ,[175,176] name[177,178] =[179,180] class[181,186] name[187,188] {[189,190] }[190,191] ,[191,192] name[193,194] =[195,196] function[197,205] name[206,207] ([207,208] )[208,209] {[209,210] return[211,217] name[218,219] }[220,221] ;[221,222] name[223,224] ([224,225] name[225,226] ==/!=/===/!==[227,230] null[231,235] ||[236,238] name[239,240] ==/!=/===/!==[241,244] void[245,249] num[250,251] ,[251,252] name[253,254] ==/!=/===/!==[255,258] void[259,263] num[264,265] &&[266,268] name[269,270] ==/!=/===/!==[271,274] null[275,279] ,[279,280] name[281,282] ==/!=/===/!==[283,285] name[286,295] ,[295,296] name[297,300] ,[300,301] name[302,303] ,[303,304] name[305,306] .[306,307] name[307,313] ,[313,314] name[315,316] ,[316,317] name[318,319] .[319,320] name[320,321] ,[321,322] name[323,324] ,[324,325] name[326,327] ,[327,328] name[329,330] ,[330,331] name[332,333] ,[333,334] name[335,336] ,[336,337] name[338,339] ,[339,340] typeof[341,347] name[348,349] ==/!=/===/!==[350,353] string[354,357|355,356]="s" )[357,358] ;[358,359] return[360,366] }[367,368] end=368
```

## parses: tree

```
Program[0,368] sourceType="module"
  body: FunctionDeclaration[0,368]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[14,15] name="b"
    body: BlockStatement[16,368]
      body[0]: VariableDeclaration[18,110] kind="var"
        declarations[0]: VariableDeclarator[22,38]
          id: Identifier[22,25] name="MAX"
          init: Literal[28,38] value=4294967295 raw="4294967295"
        declarations[1]: VariableDeclarator[40,53]
          id: Identifier[40,43] name="IDX"
          init: BinaryExpression[46,53] operator="-"
            left: Identifier[46,49] name="MAX"
            right: Literal[52,53] value=1 raw="1"
        declarations[2]: VariableDeclarator[55,68]
          id: Identifier[55,56] name="S"
          init: BinaryExpression[59,68] operator="+"
            left: Literal[59,62] value="a" raw="\"a\""
            right: Literal[65,68] value="b" raw="\"b\""
        declarations[3]: VariableDeclarator[70,81]
          id: Identifier[70,71] name="T"
          init: BinaryExpression[74,81] operator="+"
            left: Identifier[74,75] name="S"
            right: Literal[78,81] value="c" raw="\"c\""
        declarations[4]: VariableDeclarator[83,89]
          id: Identifier[83,84] name="B"
          init: UnaryExpression[87,89] prefix operator="!"
            argument: Literal[88,89] value=0 raw="0"
        declarations[5]: VariableDeclarator[91,109]
          id: Identifier[91,92] name="U"
          init: BinaryExpression[95,109] operator="+"
            left: UnaryExpression[95,103] prefix operator="typeof"
              argument: Identifier[102,103] name="x"
            right: Literal[106,109] value="y" raw="\"y\""
      body[1]: VariableDeclaration[111,126] kind="let"
        declarations: VariableDeclarator[115,125]
          id: Identifier[115,116] name="x"
          init: UnaryExpression[119,125] prefix operator="void"
            argument: Literal[124,125] value=0 raw="0"
      body[2]: VariableDeclaration[127,145] kind="var"
        declarations: VariableDeclarator[131,144]
          id: Identifier[131,132] name="w"
          init: Identifier[135,144] name="undefined"
      body[3]: ExpressionStatement[146,152]
        expression: AssignmentExpression[146,151] operator="="
          left: Identifier[146,147] name="w"
          right: Literal[150,151] value=1 raw="1"
      body[4]: VariableDeclaration[153,222] kind="var"
        declarations[0]: VariableDeclarator[157,175]
          id: Identifier[157,158] name="v"
          init: FunctionExpression[161,175]
            id: Identifier[170,171] name="n"
            body: BlockStatement[173,175]
        declarations[1]: VariableDeclarator[177,191]
          id: Identifier[177,178] name="c"
          init: ClassExpression[181,191]
            id: Identifier[187,188] name="C"
            body: ClassBody[189,191]
        declarations[2]: VariableDeclarator[193,221]
          id: Identifier[193,194] name="d"
          init: FunctionExpression[197,221]
            id: Identifier[206,207] name="e"
            body: BlockStatement[209,221]
              body: ReturnStatement[211,219]
                argument: Identifier[218,219] name="e"
      body[5]: ExpressionStatement[223,359]
        expression: CallExpression[223,358]
          callee: Identifier[223,224] name="g"
          arguments[0]: LogicalExpression[225,251] operator="||"
            left: BinaryExpression[225,235] operator="==="
              left: Identifier[225,226] name="a"
              right: Literal[231,235] raw="null"
            right: BinaryExpression[239,251] operator="==="
              left: Identifier[239,240] name="a"
              right: UnaryExpression[245,251] prefix operator="void"
                argument: Literal[250,251] value=0 raw="0"
          arguments[1]: LogicalExpression[253,279] operator="&&"
            left: BinaryExpression[253,265] operator="!=="
              left: Identifier[253,254] name="b"
              right: UnaryExpression[259,265] prefix operator="void"
                argument: Literal[264,265] value=0 raw="0"
            right: BinaryExpression[269,279] operator="!=="
              left: Identifier[269,270] name="b"
              right: Literal[275,279] raw="null"
          arguments[2]: BinaryExpression[281,295] operator="=="
            left: Identifier[281,282] name="a"
            right: Identifier[286,295] name="undefined"
          arguments[3]: Identifier[297,300] name="IDX"
          arguments[4]: Identifier[302,303] name="T"
          arguments[5]: MemberExpression[305,313]
            object: Identifier[305,306] name="T"
            property: Identifier[307,313] name="length"
          arguments[6]: Identifier[315,316] name="B"
          arguments[7]: MemberExpression[318,321]
            object: Identifier[318,319] name="B"
            property: Identifier[320,321] name="x"
          arguments[8]: Identifier[323,324] name="x"
          arguments[9]: Identifier[326,327] name="w"
          arguments[10]: Identifier[329,330] name="v"
          arguments[11]: Identifier[332,333] name="c"
          arguments[12]: Identifier[335,336] name="d"
          arguments[13]: Identifier[338,339] name="U"
          arguments[14]: BinaryExpression[341,357] operator="==="
            left: UnaryExpression[341,349] prefix operator="typeof"
              argument: Identifier[348,349] name="a"
            right: Literal[354,357] value="s" raw="\"s\""
      body[6]: ReturnStatement[360,366]
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  var MAX = 4294967295,
  IDX = MAX - 1,
  S = "a" + "b",
  T = S + "c",
  B = !0,
  U = typeof x + "y";
  let x = void 0;
  var w = undefined;
  w = 1;
  var v = function n() {},
  c = class C {},
  d =
    function e() {
      return e;
    };
  g(
    a === null || a === void 0,
    b !== void 0 && b !== null,
    a == undefined,
    IDX,
    T,
    T.length,
    B,
    B.x,
    x,
    w,
    v,
    c,
    d,
    U,
    typeof a === "s"
  );
  return;
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){var MAX=4294967295,IDX=MAX-1,S="a"+"b",T=S+"c",B=!0,U=typeof x+"y";let x=void 0;var w=undefined;w=1;var v=function n(){},c=class C{},d=function e(){return e};g(a===null||a===void 0,b!==void 0&&b!==null,a==undefined,IDX,T,T.length,B,B.x,x,w,v,c,d,U,typeof a==="s");return}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n,e){var a=typeof d+"y";let d;var u=class{};g(n==null,e!=null,n==null,4294967294,"abc","abc".length,!0,(!0).x,d,1,function(){},u,function n(){return n},a,"s"==typeof n)}
```

## prints {"mode":"copy"}: code

```
function f(a, b){ var MAX = 4294967295, IDX = MAX - 1, S = "a" + "b", T = S + "c", B = !0, U = typeof x + "y"; let x = void 0; var w = undefined; w = 1; var v = function n(){}, c = class C {}, d = function e(){ return e }; g(a === null || a === void 0, b !== void 0 && b !== null, a == undefined, IDX, T, T.length, B, B.x, x, w, v, c, d, U, typeof a === "s"); return }
```
