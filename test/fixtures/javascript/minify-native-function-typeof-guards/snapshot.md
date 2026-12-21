## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,24] )[24,25] {[26,27] return[28,34] typeof[35,41] name[42,48] ;[48,49] }[50,51] name[52,59] .[59,60] name[60,63] ([63,64] name[64,72] ([72,73] num[73,75] )[75,76] )[76,77] ;[77,78] ([79,80] function[80,88] ([89,90] )[90,91] {[92,93] var[94,97] name[98,104] =[105,106] num[107,108] ;[108,109] name[110,117] .[117,118] name[118,121] ([121,122] typeof[122,128] name[129,135] )[135,136] ;[136,137] }[138,139] )[139,140] ([140,141] )[141,142] ;[142,143] ([144,145] function[145,153] ([154,155] )[155,156] {[157,158] name[159,163] ([163,164] string[164,180|165,179]="var Symbol = 1" )[180,181] ;[181,182] name[183,190] .[190,191] name[191,194] ([194,195] typeof[195,201] name[202,208] )[208,209] ;[209,210] }[211,212] )[212,213] ([213,214] )[214,215] ;[215,216] with[217,221] ([222,223] {[223,224] name[225,231] :[231,232] num[233,235] }[236,237] )[237,238] name[239,246] .[246,247] name[247,250] ([250,251] typeof[251,257] name[258,264] )[264,265] ;[265,266] ([267,268] function[268,276] ([277,278] )[278,279] {[280,281] name[282,288] =[289,290] num[291,292] ;[292,293] name[294,301] .[301,302] name[302,305] ([305,306] typeof[306,312] name[313,319] )[319,320] ;[320,321] }[322,323] )[323,324] ([324,325] )[325,326] ;[326,327] end=328
```

## parses: tree

```
Program[0,328] sourceType="script"
  body[0]: FunctionDeclaration[0,51]
    id: Identifier[9,17] name="shadowed"
    params: Identifier[18,24] name="Symbol"
    body: BlockStatement[26,51]
      body: ReturnStatement[28,49]
        argument: UnaryExpression[35,48] prefix operator="typeof"
          argument: Identifier[42,48] name="Symbol"
  body[1]: ExpressionStatement[52,78]
    expression: CallExpression[52,77]
      callee: MemberExpression[52,63]
        object: Identifier[52,59] name="console"
        property: Identifier[60,63] name="log"
      arguments: CallExpression[64,76]
        callee: Identifier[64,72] name="shadowed"
        arguments: Literal[73,75] value=42 raw="42"
  body[2]: ExpressionStatement[79,143]
    expression: CallExpression[79,142]
      callee: FunctionExpression[80,139]
        body: BlockStatement[92,139]
          body[0]: VariableDeclaration[94,109] kind="var"
            declarations: VariableDeclarator[98,108]
              id: Identifier[98,104] name="Symbol"
              init: Literal[107,108] value=1 raw="1"
          body[1]: ExpressionStatement[110,137]
            expression: CallExpression[110,136]
              callee: MemberExpression[110,121]
                object: Identifier[110,117] name="console"
                property: Identifier[118,121] name="log"
              arguments: UnaryExpression[122,135] prefix operator="typeof"
                argument: Identifier[129,135] name="Symbol"
  body[3]: ExpressionStatement[144,216]
    expression: CallExpression[144,215]
      callee: FunctionExpression[145,212]
        body: BlockStatement[157,212]
          body[0]: ExpressionStatement[159,182]
            expression: CallExpression[159,181]
              callee: Identifier[159,163] name="eval"
              arguments: Literal[164,180] value="var Symbol = 1" raw="\"var Symbol = 1\""
          body[1]: ExpressionStatement[183,210]
            expression: CallExpression[183,209]
              callee: MemberExpression[183,194]
                object: Identifier[183,190] name="console"
                property: Identifier[191,194] name="log"
              arguments: UnaryExpression[195,208] prefix operator="typeof"
                argument: Identifier[202,208] name="Symbol"
  body[4]: WithStatement[217,266]
    object: ObjectExpression[223,237]
      properties: Property[225,235] kind="init"
        key: Identifier[225,231] name="Symbol"
        value: Literal[233,235] value=42 raw="42"
    body: ExpressionStatement[239,266]
      expression: CallExpression[239,265]
        callee: MemberExpression[239,250]
          object: Identifier[239,246] name="console"
          property: Identifier[247,250] name="log"
        arguments: UnaryExpression[251,264] prefix operator="typeof"
          argument: Identifier[258,264] name="Symbol"
  body[5]: ExpressionStatement[267,327]
    expression: CallExpression[267,326]
      callee: FunctionExpression[268,323]
        body: BlockStatement[280,323]
          body[0]: ExpressionStatement[282,293]
            expression: AssignmentExpression[282,292] operator="="
              left: Identifier[282,288] name="Symbol"
              right: Literal[291,292] value=1 raw="1"
          body[1]: ExpressionStatement[294,321]
            expression: CallExpression[294,320]
              callee: MemberExpression[294,305]
                object: Identifier[294,301] name="console"
                property: Identifier[302,305] name="log"
              arguments: UnaryExpression[306,319] prefix operator="typeof"
                argument: Identifier[313,319] name="Symbol"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (5:0)
```

## prints {"mode":"minify","compress":{"ecma":2020},"mangle":false,"ecma":2020}: code

```
function shadowed(Symbol){return typeof Symbol}console.log(shadowed(42)),console.log(`number`),function(){eval(`var Symbol = 1`),console.log(typeof Symbol)}();with({Symbol:42})console.log(typeof Symbol);Symbol=1,console.log(typeof Symbol);
```
