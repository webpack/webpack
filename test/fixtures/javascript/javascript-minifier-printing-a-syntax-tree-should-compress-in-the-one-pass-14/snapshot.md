## tokenizes: tokens

```
typeof[0,6] name[7,8] ==/!=/===/!==[9,12] string[13,21|14,20]="string" &&[22,24] typeof[25,31] name[32,33] ==/!=/===/!==[34,37] typeof[38,44] name[45,46] &&[47,49] name[50,51] ==/!=/===/!==[52,55] string[56,59|57,58]="s" &&[60,62] string[63,66|64,65]="s" ==/!=/===/!==[67,70] typeof[71,77] name[78,79] &&[80,82] string[83,86|84,85]="a" ==/!=/===/!==[87,90] string[91,94|92,93]="b" &&[95,97] typeof[98,104] name[105,106] ==/!=/===/!==[107,110] comment[111,119|113,117|111,113]/* string[120,123|121,122]="s" ;[123,124] name[125,126] [[126,127] string[127,132|128,131]="key" ][132,133] ;[133,134] name[135,136] ?.[136,138] [[138,139] string[139,143|140,142]="if" ][143,144] ;[144,145] name[146,147] [[147,148] string[148,153|149,152]="a-b" ][153,154] ;[154,155] name[156,157] =[158,159] num[160,161] [[161,162] string[162,165|163,164]="k" ][165,166] ;[166,167] name[168,169] [[169,170] comment[170,178|172,176|170,172]/* string[179,182|180,181]="k" ][182,183] ;[183,184] name[185,186] [[186,187] num[187,188] ][188,189] ;[189,190] function[191,199] name[200,201] ([201,202] )[202,203] {[203,204] return[205,211] void[212,216] num[217,218] }[219,220] function[221,229] name[230,231] ([231,232] )[232,233] {[233,234] return[235,241] name[242,251] }[252,253] function[254,262] name[263,264] ([264,265] )[265,266] {[266,267] return[268,274] void[275,279] name[280,281] ([281,282] )[282,283] }[284,285] function[286,294] name[295,296] ([296,297] )[297,298] {[298,299] return[300,306] comment[307,315|309,313|307,309]/* void[316,320] num[321,322] }[323,324] end=324
```

## parses: tree

```
Program[0,324] sourceType="module"
  body[0]: ExpressionStatement[0,124]
    expression: LogicalExpression[0,123] operator="&&"
      left: LogicalExpression[0,94] operator="&&"
        left: LogicalExpression[0,79] operator="&&"
          left: LogicalExpression[0,59] operator="&&"
            left: LogicalExpression[0,46] operator="&&"
              left: BinaryExpression[0,21] operator="==="
                left: UnaryExpression[0,8] prefix operator="typeof"
                  argument: Identifier[7,8] name="a"
                right: Literal[13,21] value="string" raw="\"string\""
              right: BinaryExpression[25,46] operator="!=="
                left: UnaryExpression[25,33] prefix operator="typeof"
                  argument: Identifier[32,33] name="b"
                right: UnaryExpression[38,46] prefix operator="typeof"
                  argument: Identifier[45,46] name="c"
            right: BinaryExpression[50,59] operator="==="
              left: Identifier[50,51] name="a"
              right: Literal[56,59] value="s" raw="\"s\""
          right: BinaryExpression[63,79] operator="==="
            left: Literal[63,66] value="s" raw="\"s\""
            right: UnaryExpression[71,79] prefix operator="typeof"
              argument: Identifier[78,79] name="a"
        right: BinaryExpression[83,94] operator="!=="
          left: Literal[83,86] value="a" raw="\"a\""
          right: Literal[91,94] value="b" raw="\"b\""
      right: BinaryExpression[98,123] operator="==="
        left: UnaryExpression[98,106] prefix operator="typeof"
          argument: Identifier[105,106] name="a"
        right: Literal[120,123] value="s" raw="\"s\""
  body[1]: ExpressionStatement[125,134]
    expression: MemberExpression[125,133] computed
      object: Identifier[125,126] name="o"
      property: Literal[127,132] value="key" raw="\"key\""
  body[2]: ExpressionStatement[135,145]
    expression: ChainExpression[135,144]
      expression: MemberExpression[135,144] computed optional
        object: Identifier[135,136] name="o"
        property: Literal[139,143] value="if" raw="\"if\""
  body[3]: ExpressionStatement[146,155]
    expression: MemberExpression[146,154] computed
      object: Identifier[146,147] name="o"
      property: Literal[148,153] value="a-b" raw="\"a-b\""
  body[4]: ExpressionStatement[156,167]
    expression: AssignmentExpression[156,166] operator="="
      left: Identifier[156,157] name="x"
      right: MemberExpression[160,166] computed
        object: Literal[160,161] value=1 raw="1"
        property: Literal[162,165] value="k" raw="\"k\""
  body[5]: ExpressionStatement[168,184]
    expression: MemberExpression[168,183] computed
      object: Identifier[168,169] name="o"
      property: Literal[179,182] value="k" raw="\"k\""
  body[6]: ExpressionStatement[185,190]
    expression: MemberExpression[185,189] computed
      object: Identifier[185,186] name="o"
      property: Literal[187,188] value=1 raw="1"
  body[7]: FunctionDeclaration[191,220]
    id: Identifier[200,201] name="f"
    body: BlockStatement[203,220]
      body: ReturnStatement[205,218]
        argument: UnaryExpression[212,218] prefix operator="void"
          argument: Literal[217,218] value=0 raw="0"
  body[8]: FunctionDeclaration[221,253]
    id: Identifier[230,231] name="g"
    body: BlockStatement[233,253]
      body: ReturnStatement[235,251]
        argument: Identifier[242,251] name="undefined"
  body[9]: FunctionDeclaration[254,285]
    id: Identifier[263,264] name="h"
    body: BlockStatement[266,285]
      body: ReturnStatement[268,283]
        argument: UnaryExpression[275,283] prefix operator="void"
          argument: CallExpression[280,283]
            callee: Identifier[280,281] name="x"
  body[10]: FunctionDeclaration[286,324]
    id: Identifier[295,296] name="k"
    body: BlockStatement[298,324]
      body: ReturnStatement[300,322]
        argument: UnaryExpression[316,322] prefix operator="void"
          argument: Literal[321,322] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
typeof a === "string" && typeof b !== typeof c && a === "s" &&
  "s" === typeof a &&
  "a" !== "b" &&
  typeof a === "s";
o["key"];
o?.["if"];
o["a-b"];
x = 1["k"];
o["k"];
o[1];
function f() {
  return void 0;
}
function g() {
  return undefined;
}
function h() {
  return void x();
}
function k() {
  return void 0;
}
```

## prints {"mode":"minify"}: code

```
typeof a==="string"&&typeof b!==typeof c&&a==="s"&&"s"===typeof a&&"a"!=="b"&&typeof a==="s";o["key"];o?.["if"];o["a-b"];x=1["k"];o["k"];o[1];function f(){return void 0}function g(){return undefined}function h(){return void x()}function k(){return void 0}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
"string"==typeof a&&typeof b!=typeof c&&a==="s"&&!1&&typeof a==/*! c */"s",o.key,o?.if,o["a-b"],x=1..k,o[/*! c */"k"],o[1];function f(){}function g(){}function h(){x()}function k(){/*! c */return void 0}
```

## prints {"mode":"copy"}: code

```
typeof a === "string" && typeof b !== typeof c && a === "s" && "s" === typeof a && "a" !== "b" && typeof a === /*! c */ "s"; o["key"]; o?.["if"]; o["a-b"]; x = 1["k"]; o[/*! c */ "k"]; o[1]; function f(){ return void 0 } function g(){ return undefined } function h(){ return void x() } function k(){ return /*! c */ void 0 }
```
