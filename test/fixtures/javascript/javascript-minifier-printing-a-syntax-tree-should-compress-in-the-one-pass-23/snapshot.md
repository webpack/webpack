## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] function[15,23] name[24,25] ([25,26] name[26,27] )[27,28] {[28,29] return[30,36] name[37,38] +/-[39,40] name[41,42] }[43,44] function[45,53] name[54,55] ([55,56] )[56,57] {[57,58] return[59,65] num[66,67] }[68,69] function[70,78] name[79,80] ([80,81] name[81,82] )[82,83] {[83,84] return[85,91] name[92,93] ?[94,95] name[96,97] ([97,98] name[98,99] +/-[100,101] num[102,103] )[103,104] :[105,106] num[107,108] }[109,110] var[111,114] name[115,116] =[117,118] name[119,120] ([120,121] num[121,122] )[122,123] ;[123,124] for[125,128] ([129,130] ;[130,131] ;[131,132] )[132,133] name[134,135] ([135,136] )[136,137] ;[137,138] name[139,140] ([140,141] name[141,142] ,[142,143] name[144,145] )[145,146] ;[146,147] function[148,156] name[157,161] ([161,162] )[162,163] {[163,164] }[164,165] name[166,170] ([170,171] )[171,172] ;[172,173] return[174,180] [[181,182] name[182,187] ([187,188] )[188,189] ][189,190] ;[190,191] function[192,200] name[201,206] ([206,207] )[207,208] {[208,209] return[210,216] num[217,218] }[219,220] }[221,222] end=222
```

## parses: tree

```
Program[0,222] sourceType="module"
  body: FunctionDeclaration[0,222]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,222]
      body[0]: FunctionDeclaration[15,44]
        id: Identifier[24,25] name="h"
        params: Identifier[26,27] name="x"
        body: BlockStatement[28,44]
          body: ReturnStatement[30,42]
            argument: BinaryExpression[37,42] operator="+"
              left: Identifier[37,38] name="x"
              right: Identifier[41,42] name="a"
      body[1]: FunctionDeclaration[45,69]
        id: Identifier[54,55] name="k"
        body: BlockStatement[57,69]
          body: ReturnStatement[59,67]
            argument: Literal[66,67] value=1 raw="1"
      body[2]: FunctionDeclaration[70,110]
        id: Identifier[79,80] name="r"
        params: Identifier[81,82] name="n"
        body: BlockStatement[83,110]
          body: ReturnStatement[85,108]
            argument: ConditionalExpression[92,108]
              test: Identifier[92,93] name="n"
              consequent: CallExpression[96,104]
                callee: Identifier[96,97] name="r"
                arguments: BinaryExpression[98,103] operator="-"
                  left: Identifier[98,99] name="n"
                  right: Literal[102,103] value=1 raw="1"
              alternate: Literal[107,108] value=0 raw="0"
      body[3]: VariableDeclaration[111,124] kind="var"
        declarations: VariableDeclarator[115,123]
          id: Identifier[115,116] name="z"
          init: CallExpression[119,123]
            callee: Identifier[119,120] name="h"
            arguments: Literal[121,122] value=2 raw="2"
      body[4]: ForStatement[125,138]
        body: ExpressionStatement[134,138]
          expression: CallExpression[134,137]
            callee: Identifier[134,135] name="k"
      body[5]: ExpressionStatement[139,147]
        expression: CallExpression[139,146]
          callee: Identifier[139,140] name="g"
          arguments[0]: Identifier[141,142] name="z"
          arguments[1]: Identifier[144,145] name="r"
      body[6]: FunctionDeclaration[148,165]
        id: Identifier[157,161] name="late"
        body: BlockStatement[163,165]
      body[7]: ExpressionStatement[166,173]
        expression: CallExpression[166,172]
          callee: Identifier[166,170] name="late"
      body[8]: ReturnStatement[174,191]
        argument: ArrayExpression[181,190]
          elements: CallExpression[182,189]
            callee: Identifier[182,187] name="early"
      body[9]: FunctionDeclaration[192,220]
        id: Identifier[201,206] name="early"
        body: BlockStatement[208,220]
          body: ReturnStatement[210,218]
            argument: Literal[217,218] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  function h(x) {
    return x + a;
  }
  function k() {
    return 1;
  }
  function r(n) {
    return n ? r(n - 1) : 0;
  }
  var z = h(2);
  for (;;) k();
  g(z, r);
  function late() {}
  late();
  return [early()];
  function early() {
    return 2;
  }
}
```

## prints {"mode":"minify"}: code

```
function f(a){function h(x){return x+a}function k(){return 1}function r(n){return n?r(n-1):0}var z=h(2);for(;;)k();g(z,r);function late(){}late();return[early()];function early(){return 2}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n){function r(n){return n?r(n-1):0}for(var t=2+n;;);return g(t,r),[2]}
```

## prints {"mode":"copy"}: code

```
function f(a){ function h(x){ return x + a } function k(){ return 1 } function r(n){ return n ? r(n - 1) : 0 } var z = h(2); for (;;) k(); g(z, r); function late(){} late(); return [early()]; function early(){ return 2 } }
```
