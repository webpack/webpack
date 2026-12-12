## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] this[14,18] .[18,19] name[19,20] =[20,21] name[21,22] }[22,23] function[23,31] name[32,33] ([33,34] name[34,35] )[35,36] {[36,37] return[37,43] name[44,45] ?[45,46] new[46,49] name[50,51] ([51,52] num[52,53] )[53,54] :[54,55] new[55,58] name[59,60] ([60,61] num[61,62] )[62,63] }[63,64] function[64,72] name[73,74] ([74,75] name[75,76] )[76,77] {[77,78] if[78,80] ([80,81] name[81,82] )[82,83] new[83,86] name[87,88] ([88,89] num[89,90] )[90,91] .[91,92] name[92,93] ;[93,94] else[94,98] new[99,102] name[103,104] ([104,105] num[105,106] )[106,107] .[107,108] name[108,109] ;[109,110] if[110,112] ([112,113] name[113,114] )[114,115] new[115,118] name[119,120] ([120,121] num[121,122] )[122,123] ;[123,124] else[124,128] new[129,132] name[133,134] ([134,135] num[135,136] )[136,137] }[137,138] function[138,146] name[147,148] ([148,149] name[149,150] )[150,151] {[151,152] return[152,158] name[159,160] ?[160,161] new[161,164] name[165,166] ([166,167] num[167,168] )[168,169] :[169,170] name[170,171] ([171,172] num[172,173] )[173,174] }[174,175] name[175,182] .[182,183] name[183,186] ([186,187] name[187,188] ([188,189] num[189,190] )[190,191] .[191,192] name[192,193] ,[193,194] name[194,195] ([195,196] num[196,197] )[197,198] ,[198,199] typeof[199,205] name[206,207] ([207,208] num[208,209] )[209,210] )[210,211] end=211
```

## parses: tree

```
Program[0,211] sourceType="module"
  body[0]: FunctionDeclaration[0,23]
    id: Identifier[9,10] name="F"
    params: Identifier[11,12] name="v"
    body: BlockStatement[13,23]
      body: ExpressionStatement[14,22]
        expression: AssignmentExpression[14,22] operator="="
          left: MemberExpression[14,20]
            object: ThisExpression[14,18]
            property: Identifier[19,20] name="v"
          right: Identifier[21,22] name="v"
  body[1]: FunctionDeclaration[23,64]
    id: Identifier[32,33] name="f"
    params: Identifier[34,35] name="c"
    body: BlockStatement[36,64]
      body: ReturnStatement[37,63]
        argument: ConditionalExpression[44,63]
          test: Identifier[44,45] name="c"
          consequent: NewExpression[46,54]
            callee: Identifier[50,51] name="F"
            arguments: Literal[52,53] value=1 raw="1"
          alternate: NewExpression[55,63]
            callee: Identifier[59,60] name="F"
            arguments: Literal[61,62] value=2 raw="2"
  body[2]: FunctionDeclaration[64,138]
    id: Identifier[73,74] name="g"
    params: Identifier[75,76] name="c"
    body: BlockStatement[77,138]
      body[0]: IfStatement[78,110]
        test: Identifier[81,82] name="c"
        consequent: ExpressionStatement[83,94]
          expression: MemberExpression[83,93]
            object: NewExpression[83,91]
              callee: Identifier[87,88] name="F"
              arguments: Literal[89,90] value=1 raw="1"
            property: Identifier[92,93] name="v"
        alternate: ExpressionStatement[99,110]
          expression: MemberExpression[99,109]
            object: NewExpression[99,107]
              callee: Identifier[103,104] name="F"
              arguments: Literal[105,106] value=2 raw="2"
            property: Identifier[108,109] name="v"
      body[1]: IfStatement[110,137]
        test: Identifier[113,114] name="c"
        consequent: ExpressionStatement[115,124]
          expression: NewExpression[115,123]
            callee: Identifier[119,120] name="F"
            arguments: Literal[121,122] value=3 raw="3"
        alternate: ExpressionStatement[129,137]
          expression: NewExpression[129,137]
            callee: Identifier[133,134] name="F"
            arguments: Literal[135,136] value=4 raw="4"
  body[3]: FunctionDeclaration[138,175]
    id: Identifier[147,148] name="h"
    params: Identifier[149,150] name="c"
    body: BlockStatement[151,175]
      body: ReturnStatement[152,174]
        argument: ConditionalExpression[159,174]
          test: Identifier[159,160] name="c"
          consequent: NewExpression[161,169]
            callee: Identifier[165,166] name="F"
            arguments: Literal[167,168] value=1 raw="1"
          alternate: CallExpression[170,174]
            callee: Identifier[170,171] name="F"
            arguments: Literal[172,173] value=2 raw="2"
  body[4]: ExpressionStatement[175,211]
    expression: CallExpression[175,211]
      callee: MemberExpression[175,186]
        object: Identifier[175,182] name="console"
        property: Identifier[183,186] name="log"
      arguments[0]: MemberExpression[187,193]
        object: CallExpression[187,191]
          callee: Identifier[187,188] name="f"
          arguments: Literal[189,190] value=1 raw="1"
        property: Identifier[192,193] name="v"
      arguments[1]: CallExpression[194,198]
        callee: Identifier[194,195] name="g"
        arguments: Literal[196,197] value=0 raw="0"
      arguments[2]: UnaryExpression[199,210] prefix operator="typeof"
        argument: CallExpression[206,210]
          callee: Identifier[206,207] name="h"
          arguments: Literal[208,209] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function F(v) {
  this.v = v;
}
function f(c) {
  return c ? new F(1) : new F(2);
}
function g(c) {
  if (c) new F(1).v; else new F(2).v;
  if (c) new F(3); else new F(4);
}
function h(c) {
  return c ? new F(1) : F(2);
}
console.log(f(1).v, g(0), typeof h(0));
```

## prints {"mode":"minify"}: code

```
function F(v){this.v=v}function f(c){return c?new F(1):new F(2)}function g(c){if(c)new F(1).v;else new F(2).v;if(c)new F(3);else new F(4)}function h(c){return c?new F(1):F(2)}console.log(f(1).v,g(0),typeof h(0));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function F(v){this.v=v}function f(c){return new F(c?1:2)}function g(c){c?new F(1).v:new F(2).v,new F(c?3:4)}function h(c){return c?new F(1):F(2)}console.log(f(1).v,g(0),typeof h(0));
```

## prints {"mode":"copy"}: code

```
function F(v){this.v=v}function f(c){return c?new F(1):new F(2)}function g(c){if(c)new F(1).v;else new F(2).v;if(c)new F(3);else new F(4)}function h(c){return c?new F(1):F(2)}console.log(f(1).v,g(0),typeof h(0))
```
