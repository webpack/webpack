## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] return[14,20] [[20,21] name[21,22] ][22,23] }[23,24] function[24,32] name[33,34] ([34,35] name[35,36] )[36,37] {[37,38] if[38,40] ([40,41] !/~[41,42] name[42,43] )[43,44] return[44,50] name[51,52] ([52,53] num[53,54] )[54,55] ;[55,56] else[56,60] return[61,67] name[68,69] ([69,70] num[70,71] )[71,72] }[72,73] name[73,80] .[80,81] name[81,84] ([84,85] name[85,86] ([86,87] num[87,88] )[88,89] [[89,90] num[90,91] ][91,92] ,[92,93] name[93,94] ([94,95] num[95,96] )[96,97] [[97,98] num[98,99] ][99,100] ,[100,101] ([101,102] name[102,103] =>[103,105] !/~[105,106] name[106,107] ?[107,108] name[108,109] ([109,110] num[110,111] )[111,112] :[112,113] name[113,114] ([114,115] num[115,116] )[116,117] )[117,118] ([118,119] num[119,120] )[120,121] [[121,122] num[122,123] ][123,124] )[124,125] end=125
```

## parses: tree

```
Program[0,125] sourceType="module"
  body[0]: FunctionDeclaration[0,24]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,24]
      body: ReturnStatement[14,23]
        argument: ArrayExpression[20,23]
          elements: Identifier[21,22] name="a"
  body[1]: FunctionDeclaration[24,73]
    id: Identifier[33,34] name="r"
    params: Identifier[35,36] name="x"
    body: BlockStatement[37,73]
      body: IfStatement[38,72]
        test: UnaryExpression[41,43] prefix operator="!"
          argument: Identifier[42,43] name="x"
        consequent: ReturnStatement[44,56]
          argument: CallExpression[51,55]
            callee: Identifier[51,52] name="f"
            arguments: Literal[53,54] value=1 raw="1"
        alternate: ReturnStatement[61,72]
          argument: CallExpression[68,72]
            callee: Identifier[68,69] name="f"
            arguments: Literal[70,71] value=2 raw="2"
  body[2]: ExpressionStatement[73,125]
    expression: CallExpression[73,125]
      callee: MemberExpression[73,84]
        object: Identifier[73,80] name="console"
        property: Identifier[81,84] name="log"
      arguments[0]: MemberExpression[85,92] computed
        object: CallExpression[85,89]
          callee: Identifier[85,86] name="r"
          arguments: Literal[87,88] value=0 raw="0"
        property: Literal[90,91] value=0 raw="0"
      arguments[1]: MemberExpression[93,100] computed
        object: CallExpression[93,97]
          callee: Identifier[93,94] name="r"
          arguments: Literal[95,96] value=1 raw="1"
        property: Literal[98,99] value=0 raw="0"
      arguments[2]: MemberExpression[101,124] computed
        object: CallExpression[101,121]
          callee: ArrowFunctionExpression[102,117] expression
            params: Identifier[102,103] name="x"
            body: ConditionalExpression[105,117]
              test: UnaryExpression[105,107] prefix operator="!"
                argument: Identifier[106,107] name="x"
              consequent: CallExpression[108,112]
                callee: Identifier[108,109] name="f"
                arguments: Literal[110,111] value=3 raw="3"
              alternate: CallExpression[113,117]
                callee: Identifier[113,114] name="f"
                arguments: Literal[115,116] value=4 raw="4"
          arguments: Literal[119,120] value=0 raw="0"
        property: Literal[122,123] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  return [a];
}
function r(x) {
  if (!x) return f(1); else return f(2);
}
console.log(r(0)[0], r(1)[0], ((x) => !x ? f(3) : f(4))(0)[0]);
```

## prints {"mode":"minify"}: code

```
function f(a){return[a]}function r(x){if(!x)return f(1);else return f(2)}console.log(r(0)[0],r(1)[0],(x=>!x?f(3):f(4))(0)[0]);
```

## prints {"mode":"copy"}: code

```
function f(a){return[a]}function r(x){if(!x)return f(1);else return f(2)}console.log(r(0)[0],r(1)[0],(x=>!x?f(3):f(4))(0)[0])
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(a){return[a]}function r(x){return f(x?2:1)}console.log(r(0)[0],r(1)[0],f(3)[0]);
```
