## tokenizes: tokens

```
const[0,5] name[6,7] =[7,8] name[8,9] =>[9,11] delete[11,17] ([18,19] comment[19,30|21,28|19,21]/* name[31,32] )[32,33] ;[33,34] name[34,44] .[44,45] name[45,51] =[51,52] [[52,53] name[53,54] ([54,55] num[55,56] )[56,57] ,[57,58] name[58,59] ([59,60] num[60,61] )[61,62] ][62,63] ;[63,64] name[65,72] .[72,73] name[73,76] ([76,77] name[77,81] .[81,82] name[82,91] ([91,92] name[92,102] .[102,103] name[103,109] ,[109,110] ([111,112] name[112,115] ,[115,116] name[117,122] )[122,123] =>[124,126] typeof[127,133] name[134,139] ==/!=/===/!==[140,143] string[144,152|145,151]="number" ?[153,154] name[155,161] .[161,162] name[162,164] ([164,165] name[165,170] ,[170,171] +/-[172,173] num[173,174] )[174,175] ?[176,177] string[178,182|179,181]="-0" :[183,184] name[185,191] ([191,192] name[192,197] )[197,198] :[199,200] name[201,206] )[206,207] )[207,208] ;[208,209] end=210
```

## parses: tree

```
Program[0,210] sourceType="script"
  body[0]: VariableDeclaration[0,34] kind="const"
    declarations: VariableDeclarator[6,33]
      id: Identifier[6,7] name="f"
      init: ArrowFunctionExpression[8,33] expression
        params: Identifier[8,9] name="x"
        body: UnaryExpression[11,33] prefix operator="delete"
          argument: Identifier[31,32] name="x"
  body[1]: ExpressionStatement[34,64]
    expression: AssignmentExpression[34,63] operator="="
      left: MemberExpression[34,51]
        object: Identifier[34,44] name="globalThis"
        property: Identifier[45,51] name="result"
      right: ArrayExpression[52,63]
        elements[0]: CallExpression[53,57]
          callee: Identifier[53,54] name="f"
          arguments: Literal[55,56] value=2 raw="2"
        elements[1]: CallExpression[58,62]
          callee: Identifier[58,59] name="f"
          arguments: Literal[60,61] value=2 raw="2"
  body[2]: ExpressionStatement[65,209]
    expression: CallExpression[65,208]
      callee: MemberExpression[65,76]
        object: Identifier[65,72] name="console"
        property: Identifier[73,76] name="log"
      arguments: CallExpression[77,207]
        callee: MemberExpression[77,91]
          object: Identifier[77,81] name="JSON"
          property: Identifier[82,91] name="stringify"
        arguments[0]: MemberExpression[92,109]
          object: Identifier[92,102] name="globalThis"
          property: Identifier[103,109] name="result"
        arguments[1]: ArrowFunctionExpression[111,206] expression
          params[0]: Identifier[112,115] name="key"
          params[1]: Identifier[117,122] name="value"
          body: ConditionalExpression[127,206]
            test: BinaryExpression[127,152] operator="==="
              left: UnaryExpression[127,139] prefix operator="typeof"
                argument: Identifier[134,139] name="value"
              right: Literal[144,152] value="number" raw="\"number\""
            consequent: ConditionalExpression[155,198]
              test: CallExpression[155,175]
                callee: MemberExpression[155,164]
                  object: Identifier[155,161] name="Object"
                  property: Identifier[162,164] name="is"
                arguments[0]: Identifier[165,170] name="value"
                arguments[1]: UnaryExpression[172,174] prefix operator="-"
                  argument: Literal[173,174] value=0 raw="0"
              consequent: Literal[178,182] value="-0" raw="\"-0\""
              alternate: CallExpression[185,198]
                callee: Identifier[185,191] name="String"
                arguments: Identifier[192,197] name="value"
            alternate: Identifier[201,206] name="value"
```

## prints {"mode":"beautify"}: code

```
throws: Deleting local variable in strict mode (1:11)
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":false,"format":{"comments":true},"ecma":2020}: code

```
let f=x=>delete/*! keep */x;globalThis.result=[!1,!1],console.log(JSON.stringify(globalThis.result,(key,value)=>`number`==typeof value?Object.is(value,-0)?`-0`:String(value):value));
```
