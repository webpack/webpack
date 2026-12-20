## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,19] ,[19,20] name[20,21] )[21,22] {[22,23] name[23,24] ([24,25] num[25,26] )[26,27] ,[27,28] function[28,36] ([36,37] name[37,38] )[38,39] {[39,40] if[40,42] ([42,43] name[43,44] )[44,45] return[45,51] name[52,53] ;[53,54] name[54,55] ([55,56] name[56,57] )[57,58] }[58,59] ([59,60] name[60,61] )[61,62] ;[62,63] void[63,67] function[68,76] ([76,77] name[77,78] )[78,79] {[79,80] if[80,82] ([82,83] name[83,84] )[84,85] return[85,91] name[92,93] ;[93,94] name[94,95] ([95,96] num[96,97] )[97,98] }[98,99] ([99,100] name[100,101] )[101,102] ;[102,103] !/~[103,104] function[104,112] ([112,113] name[113,114] )[114,115] {[115,116] if[116,118] ([118,119] name[119,120] )[120,121] return[121,127] ;[127,128] name[128,129] ([129,130] num[130,131] )[131,132] }[132,133] ([133,134] name[134,135] )[135,136] ;[136,137] name[137,138] =[138,139] void[139,143] function[144,152] ([152,153] name[153,154] )[154,155] {[155,156] name[156,157] ([157,158] name[158,159] )[159,160] }[160,161] ([161,162] name[162,163] )[163,164] }[164,165] end=165
```

## parses: tree

```
Program[0,165] sourceType="module"
  body: ExportNamedDeclaration[0,165]
    declaration: FunctionDeclaration[7,165]
      id: Identifier[16,17] name="u"
      params[0]: Identifier[18,19] name="y"
      params[1]: Identifier[20,21] name="t"
      body: BlockStatement[22,165]
        body[0]: ExpressionStatement[23,63]
          expression: SequenceExpression[23,62]
            expressions[0]: CallExpression[23,27]
              callee: Identifier[23,24] name="t"
              arguments: Literal[25,26] value=5 raw="5"
            expressions[1]: CallExpression[28,62]
              callee: FunctionExpression[28,59]
                params: Identifier[37,38] name="e"
                body: BlockStatement[39,59]
                  body[0]: IfStatement[40,54]
                    test: Identifier[43,44] name="e"
                    consequent: ReturnStatement[45,54]
                      argument: Identifier[52,53] name="e"
                  body[1]: ExpressionStatement[54,58]
                    expression: CallExpression[54,58]
                      callee: Identifier[54,55] name="t"
                      arguments: Identifier[56,57] name="e"
              arguments: Identifier[60,61] name="y"
        body[1]: ExpressionStatement[63,103]
          expression: UnaryExpression[63,102] prefix operator="void"
            argument: CallExpression[68,102]
              callee: FunctionExpression[68,99]
                params: Identifier[77,78] name="e"
                body: BlockStatement[79,99]
                  body[0]: IfStatement[80,94]
                    test: Identifier[83,84] name="e"
                    consequent: ReturnStatement[85,94]
                      argument: Identifier[92,93] name="t"
                  body[1]: ExpressionStatement[94,98]
                    expression: CallExpression[94,98]
                      callee: Identifier[94,95] name="t"
                      arguments: Literal[96,97] value=6 raw="6"
              arguments: Identifier[100,101] name="y"
        body[2]: ExpressionStatement[103,137]
          expression: UnaryExpression[103,136] prefix operator="!"
            argument: CallExpression[104,136]
              callee: FunctionExpression[104,133]
                params: Identifier[113,114] name="e"
                body: BlockStatement[115,133]
                  body[0]: IfStatement[116,128]
                    test: Identifier[119,120] name="e"
                    consequent: ReturnStatement[121,128]
                  body[1]: ExpressionStatement[128,132]
                    expression: CallExpression[128,132]
                      callee: Identifier[128,129] name="t"
                      arguments: Literal[130,131] value=7 raw="7"
              arguments: Identifier[134,135] name="y"
        body[3]: ExpressionStatement[137,164]
          expression: AssignmentExpression[137,164] operator="="
            left: Identifier[137,138] name="x"
            right: UnaryExpression[139,164] prefix operator="void"
              argument: CallExpression[144,164]
                callee: FunctionExpression[144,161]
                  params: Identifier[153,154] name="e"
                  body: BlockStatement[155,161]
                    body: ExpressionStatement[156,160]
                      expression: CallExpression[156,160]
                        callee: Identifier[156,157] name="t"
                        arguments: Identifier[158,159] name="e"
                arguments: Identifier[162,163] name="y"
```

## prints {"mode":"beautify"}: code

```
export function u(y, t) {
  t(5),
  function (e) {
    if (e) return e;
    t(e);
  }(y);
  void function (e) {
    if (e) return t;
    t(6);
  }(y);
  !function (e) {
    if (e) return;
    t(7);
  }(y);
  x =
    void function (e) {
      t(e);
    }(y);
}
```

## prints {"mode":"minify"}: code

```
export function u(y,t){t(5),function(e){if(e)return e;t(e)}(y);void function(e){if(e)return t;t(6)}(y);!function(e){if(e)return;t(7)}(y);x=void function(e){t(e)}(y)}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export function u(t,e){e(5),t||e(t),t||e(6),t||e(7),x=void function(t){e(t)}(t)}
```

## prints {"mode":"copy"}: code

```
export function u(y,t){t(5),function(e){if(e)return e;t(e)}(y);void function(e){if(e)return t;t(6)}(y);!function(e){if(e)return;t(7)}(y);x=void function(e){t(e)}(y)}
```
