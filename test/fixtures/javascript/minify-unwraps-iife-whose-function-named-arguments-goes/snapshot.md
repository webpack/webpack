## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[16,24] name[25,34] ([34,35] )[35,36] {[37,38] }[38,39] name[41,48] .[48,49] name[49,52] ([52,53] typeof[53,59] name[60,69] )[69,70] ;[70,71] }[72,73] )[73,74] ([74,75] )[75,76] ;[76,77] function[78,86] name[87,92] ([92,93] )[93,94] {[95,96] ([98,99] function[99,107] ([108,109] )[109,110] {[111,112] function[115,123] name[124,133] ([133,134] )[134,135] {[136,137] }[137,138] name[141,148] .[148,149] name[149,152] ([152,153] typeof[153,159] name[160,169] )[169,170] ;[170,171] }[173,174] )[174,175] ([175,176] )[176,177] ;[177,178] return[180,186] name[187,196] .[196,197] name[197,203] ;[203,204] }[205,206] name[207,214] .[214,215] name[215,218] ([218,219] name[219,224] ([224,225] num[225,226] ,[226,227] num[228,229] )[229,230] )[230,231] ;[231,232] ([233,234] function[234,242] ([243,244] )[244,245] {[246,247] function[249,257] name[258,267] ([267,268] )[268,269] {[270,271] }[271,272] name[274,283] =[284,285] num[286,287] ;[287,288] name[290,297] .[297,298] name[298,301] ([301,302] name[302,311] ,[311,312] typeof[313,319] name[320,329] )[329,330] ;[330,331] }[332,333] )[333,334] ([334,335] )[335,336] ;[336,337] end=338
```

## parses: tree

```
Program[0,338] sourceType="script"
  body[0]: ExpressionStatement[0,77]
    expression: CallExpression[0,76]
      callee: FunctionExpression[1,73]
        body: BlockStatement[13,73]
          body[0]: FunctionDeclaration[16,39]
            id: Identifier[25,34] name="arguments"
            body: BlockStatement[37,39]
          body[1]: ExpressionStatement[41,71]
            expression: CallExpression[41,70]
              callee: MemberExpression[41,52]
                object: Identifier[41,48] name="console"
                property: Identifier[49,52] name="log"
              arguments: UnaryExpression[53,69] prefix operator="typeof"
                argument: Identifier[60,69] name="arguments"
  body[1]: FunctionDeclaration[78,206]
    id: Identifier[87,92] name="outer"
    body: BlockStatement[95,206]
      body[0]: ExpressionStatement[98,178]
        expression: CallExpression[98,177]
          callee: FunctionExpression[99,174]
            body: BlockStatement[111,174]
              body[0]: FunctionDeclaration[115,138]
                id: Identifier[124,133] name="arguments"
                body: BlockStatement[136,138]
              body[1]: ExpressionStatement[141,171]
                expression: CallExpression[141,170]
                  callee: MemberExpression[141,152]
                    object: Identifier[141,148] name="console"
                    property: Identifier[149,152] name="log"
                  arguments: UnaryExpression[153,169] prefix operator="typeof"
                    argument: Identifier[160,169] name="arguments"
      body[1]: ReturnStatement[180,204]
        argument: MemberExpression[187,203]
          object: Identifier[187,196] name="arguments"
          property: Identifier[197,203] name="length"
  body[2]: ExpressionStatement[207,232]
    expression: CallExpression[207,231]
      callee: MemberExpression[207,218]
        object: Identifier[207,214] name="console"
        property: Identifier[215,218] name="log"
      arguments: CallExpression[219,230]
        callee: Identifier[219,224] name="outer"
        arguments[0]: Literal[225,226] value=1 raw="1"
        arguments[1]: Literal[228,229] value=2 raw="2"
  body[3]: ExpressionStatement[233,337]
    expression: CallExpression[233,336]
      callee: FunctionExpression[234,333]
        body: BlockStatement[246,333]
          body[0]: FunctionDeclaration[249,272]
            id: Identifier[258,267] name="arguments"
            body: BlockStatement[270,272]
          body[1]: ExpressionStatement[274,288]
            expression: AssignmentExpression[274,287] operator="="
              left: Identifier[274,283] name="arguments"
              right: Literal[286,287] value=1 raw="1"
          body[2]: ExpressionStatement[290,331]
            expression: CallExpression[290,330]
              callee: MemberExpression[290,301]
                object: Identifier[290,297] name="console"
                property: Identifier[298,301] name="log"
              arguments[0]: Identifier[302,311] name="arguments"
              arguments[1]: UnaryExpression[313,329] prefix operator="typeof"
                argument: Identifier[320,329] name="arguments"
```

## prints {"mode":"beautify"}: code

```
throws: Binding arguments in strict mode (2:10)
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
function outer(){return console.log("function"),arguments.length}console.log("function"),console.log(outer(1,2)),function(){function arguments(){}arguments=1,console.log(arguments,typeof arguments)}();
```
