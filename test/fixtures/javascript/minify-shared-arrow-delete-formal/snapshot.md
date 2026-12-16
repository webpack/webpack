## tokenizes: tokens

```
const[0,5] name[6,7] =[7,8] name[8,9] =>[9,11] delete[11,17] name[18,19] ;[19,20] name[20,30] .[30,31] name[31,37] =[37,38] [[38,39] name[39,40] ([40,41] num[41,42] )[42,43] ,[43,44] name[44,45] ([45,46] num[46,47] )[47,48] ][48,49] ;[49,50] name[51,58] .[58,59] name[59,62] ([62,63] name[63,67] .[67,68] name[68,77] ([77,78] name[78,88] .[88,89] name[89,95] ,[95,96] ([97,98] name[98,101] ,[101,102] name[103,108] )[108,109] =>[110,112] typeof[113,119] name[120,125] ==/!=/===/!==[126,129] string[130,138|131,137]="number" ?[139,140] name[141,147] .[147,148] name[148,150] ([150,151] name[151,156] ,[156,157] +/-[158,159] num[159,160] )[160,161] ?[162,163] string[164,168|165,167]="-0" :[169,170] name[171,177] ([177,178] name[178,183] )[183,184] :[185,186] name[187,192] )[192,193] )[193,194] ;[194,195] end=196
```

## parses: tree

```
Program[0,196] sourceType="script"
  body[0]: VariableDeclaration[0,20] kind="const"
    declarations: VariableDeclarator[6,19]
      id: Identifier[6,7] name="f"
      init: ArrowFunctionExpression[8,19] expression
        params: Identifier[8,9] name="x"
        body: UnaryExpression[11,19] prefix operator="delete"
          argument: Identifier[18,19] name="x"
  body[1]: ExpressionStatement[20,50]
    expression: AssignmentExpression[20,49] operator="="
      left: MemberExpression[20,37]
        object: Identifier[20,30] name="globalThis"
        property: Identifier[31,37] name="result"
      right: ArrayExpression[38,49]
        elements[0]: CallExpression[39,43]
          callee: Identifier[39,40] name="f"
          arguments: Literal[41,42] value=2 raw="2"
        elements[1]: CallExpression[44,48]
          callee: Identifier[44,45] name="f"
          arguments: Literal[46,47] value=2 raw="2"
  body[2]: ExpressionStatement[51,195]
    expression: CallExpression[51,194]
      callee: MemberExpression[51,62]
        object: Identifier[51,58] name="console"
        property: Identifier[59,62] name="log"
      arguments: CallExpression[63,193]
        callee: MemberExpression[63,77]
          object: Identifier[63,67] name="JSON"
          property: Identifier[68,77] name="stringify"
        arguments[0]: MemberExpression[78,95]
          object: Identifier[78,88] name="globalThis"
          property: Identifier[89,95] name="result"
        arguments[1]: ArrowFunctionExpression[97,192] expression
          params[0]: Identifier[98,101] name="key"
          params[1]: Identifier[103,108] name="value"
          body: ConditionalExpression[113,192]
            test: BinaryExpression[113,138] operator="==="
              left: UnaryExpression[113,125] prefix operator="typeof"
                argument: Identifier[120,125] name="value"
              right: Literal[130,138] value="number" raw="\"number\""
            consequent: ConditionalExpression[141,184]
              test: CallExpression[141,161]
                callee: MemberExpression[141,150]
                  object: Identifier[141,147] name="Object"
                  property: Identifier[148,150] name="is"
                arguments[0]: Identifier[151,156] name="value"
                arguments[1]: UnaryExpression[158,160] prefix operator="-"
                  argument: Literal[159,160] value=0 raw="0"
              consequent: Literal[164,168] value="-0" raw="\"-0\""
              alternate: CallExpression[171,184]
                callee: Identifier[171,177] name="String"
                arguments: Identifier[178,183] name="value"
            alternate: Identifier[187,192] name="value"
```

## prints {"mode":"beautify"}: code

```
throws: Deleting local variable in strict mode (1:11)
```

## prints {"compress":{"toplevel":true},"mangle":false,"mode":"minify","module":false,"ecma":2020}: code

```
globalThis.result=[!1,!1],console.log(JSON.stringify(globalThis.result,(key,value)=>`number`==typeof value?Object.is(value,-0)?`-0`:String(value):value));
```
