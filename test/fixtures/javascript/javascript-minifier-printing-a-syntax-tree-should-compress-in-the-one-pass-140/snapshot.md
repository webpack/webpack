## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] function[15,23] name[24,25] ([25,26] )[26,27] {[28,29] return[30,36] name[37,38] ([38,39] )[39,40] }[41,42] function[43,51] name[52,53] ([53,54] )[54,55] {[56,57] return[58,64] name[65,74] .[74,75] name[75,81] }[82,83] function[84,92] name[93,94] ([94,95] )[95,96] {[97,98] return[99,105] name[106,107] ([107,108] num[108,109] )[109,110] }[111,112] function[113,121] name[122,123] ([123,124] name[124,125] )[125,126] {[127,128] return[129,135] ([136,137] )[137,138] =>[139,141] name[142,143] }[144,145] return[146,152] [[153,154] name[154,155] ([155,156] )[156,157] ,[157,158] name[159,160] ([160,161] )[161,162] ,[162,163] name[164,165] ([165,166] )[166,167] ,[167,168] name[169,170] ([170,171] )[171,172] ][172,173] }[174,175] end=175
```

## parses: tree

```
Program[0,175] sourceType="module"
  body: FunctionDeclaration[0,175]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,175]
      body[0]: FunctionDeclaration[15,42]
        id: Identifier[24,25] name="r"
        body: BlockStatement[28,42]
          body: ReturnStatement[30,40]
            argument: CallExpression[37,40]
              callee: Identifier[37,38] name="a"
      body[1]: FunctionDeclaration[43,83]
        id: Identifier[52,53] name="a"
        body: BlockStatement[56,83]
          body: ReturnStatement[58,81]
            argument: MemberExpression[65,81]
              object: Identifier[65,74] name="arguments"
              property: Identifier[75,81] name="callee"
      body[2]: FunctionDeclaration[84,112]
        id: Identifier[93,94] name="s"
        body: BlockStatement[97,112]
          body: ReturnStatement[99,110]
            argument: CallExpression[106,110]
              callee: Identifier[106,107] name="b"
              arguments: Literal[108,109] value=1 raw="1"
      body[3]: FunctionDeclaration[113,145]
        id: Identifier[122,123] name="b"
        params: Identifier[124,125] name="n"
        body: BlockStatement[127,145]
          body: ReturnStatement[129,143]
            argument: ArrowFunctionExpression[136,143] expression
              body: Identifier[142,143] name="n"
      body[4]: ReturnStatement[146,173]
        argument: ArrayExpression[153,173]
          elements[0]: CallExpression[154,157]
            callee: Identifier[154,155] name="r"
          elements[1]: CallExpression[159,162]
            callee: Identifier[159,160] name="r"
          elements[2]: CallExpression[164,167]
            callee: Identifier[164,165] name="s"
          elements[3]: CallExpression[169,172]
            callee: Identifier[169,170] name="s"
```

## prints {"mode":"beautify"}: code

```
function f() {
  function r() {
    return a();
  }
  function a() {
    return arguments.callee;
  }
  function s() {
    return b(1);
  }
  function b(n) {
    return () => n;
  }
  return [r(), r(), s(), s()];
}
```

## prints {"mode":"minify"}: code

```
function f(){function r(){return a()}function a(){return arguments.callee}function s(){return b(1)}function b(n){return()=>n}return[r(),r(),s(),s()]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){function n(){return r()}function r(){return arguments.callee}function t(){return()=>1}return[n(),n(),t(),t()]}
```

## prints {"mode":"copy"}: code

```
function f() { function r() { return a() } function a() { return arguments.callee } function s() { return b(1) } function b(n) { return () => n } return [r(), r(), s(), s()] }
```
