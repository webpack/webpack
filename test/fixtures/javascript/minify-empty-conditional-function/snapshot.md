## tokenizes: tokens

```
name[0,6] .[6,7] name[7,21] ([21,22] name[22,32] ,[32,33] string[34,41|35,40]="ready" ,[41,42] {[43,44] name[46,49] ([49,50] )[50,51] {[52,53] name[56,63] .[63,64] name[64,67] ([67,68] string[68,74|69,73]="test" )[74,75] ;[75,76] return[79,85] true[86,90] ;[90,91] }[93,94] }[95,96] )[96,97] ;[97,98] name[99,105] .[105,106] name[106,120] ([120,121] name[121,131] ,[131,132] string[133,144|134,143]="available" ,[144,145] {[146,147] name[149,152] ([152,153] )[153,154] {[155,156] name[159,166] .[166,167] name[167,170] ([170,171] string[171,179|172,178]="branch" )[179,180] ;[180,181] return[184,190] true[191,195] ;[195,196] }[198,199] }[200,201] )[201,202] ;[202,203] ([204,205] function[205,213] ([214,215] )[215,216] {[217,218] if[220,222] ([223,224] !/~[224,225] name[225,235] .[235,236] name[236,241] )[241,242] return[243,249] ;[249,250] if[252,254] ([255,256] name[256,266] .[266,267] name[267,276] )[276,277] function[278,286] name[287,293] ([293,294] )[294,295] {[296,297] }[297,298] }[299,300] )[300,301] ([301,302] )[302,303] ;[303,304] function[306,314] name[315,319] ([319,320] name[320,329] )[329,330] {[331,332] if[334,336] ([337,338] name[338,347] )[347,348] function[349,357] name[358,366] ([366,367] )[367,368] {[369,370] }[370,371] name[373,380] .[380,381] name[381,384] ([384,385] typeof[385,391] name[392,400] )[400,401] ;[401,402] }[403,404] name[405,409] ([409,410] false[410,415] )[415,416] ;[416,417] name[418,422] ([422,423] true[423,427] )[427,428] ;[428,429] end=430
```

## parses: tree

```
Program[0,430] sourceType="script"
  body[0]: ExpressionStatement[0,98]
    expression: CallExpression[0,97]
      callee: MemberExpression[0,21]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,21] name="defineProperty"
      arguments[0]: Identifier[22,32] name="globalThis"
      arguments[1]: Literal[34,41] value="ready" raw="\"ready\""
      arguments[2]: ObjectExpression[43,96]
        properties: Property[46,94] method kind="init"
          key: Identifier[46,49] name="get"
          value: FunctionExpression[49,94]
            body: BlockStatement[52,94]
              body[0]: ExpressionStatement[56,76]
                expression: CallExpression[56,75]
                  callee: MemberExpression[56,67]
                    object: Identifier[56,63] name="console"
                    property: Identifier[64,67] name="log"
                  arguments: Literal[68,74] value="test" raw="\"test\""
              body[1]: ReturnStatement[79,91]
                argument: Literal[86,90] value=true raw="true"
  body[1]: ExpressionStatement[99,203]
    expression: CallExpression[99,202]
      callee: MemberExpression[99,120]
        object: Identifier[99,105] name="Object"
        property: Identifier[106,120] name="defineProperty"
      arguments[0]: Identifier[121,131] name="globalThis"
      arguments[1]: Literal[133,144] value="available" raw="\"available\""
      arguments[2]: ObjectExpression[146,201]
        properties: Property[149,199] method kind="init"
          key: Identifier[149,152] name="get"
          value: FunctionExpression[152,199]
            body: BlockStatement[155,199]
              body[0]: ExpressionStatement[159,181]
                expression: CallExpression[159,180]
                  callee: MemberExpression[159,170]
                    object: Identifier[159,166] name="console"
                    property: Identifier[167,170] name="log"
                  arguments: Literal[171,179] value="branch" raw="\"branch\""
              body[1]: ReturnStatement[184,196]
                argument: Literal[191,195] value=true raw="true"
  body[2]: ExpressionStatement[204,304]
    expression: CallExpression[204,303]
      callee: FunctionExpression[205,300]
        body: BlockStatement[217,300]
          body[0]: IfStatement[220,250]
            test: UnaryExpression[224,241] prefix operator="!"
              argument: MemberExpression[225,241]
                object: Identifier[225,235] name="globalThis"
                property: Identifier[236,241] name="ready"
            consequent: ReturnStatement[243,250]
          body[1]: IfStatement[252,298]
            test: MemberExpression[256,276]
              object: Identifier[256,266] name="globalThis"
              property: Identifier[267,276] name="available"
            consequent: FunctionDeclaration[278,298]
              id: Identifier[287,293] name="unused"
              body: BlockStatement[296,298]
  body[3]: FunctionDeclaration[306,404]
    id: Identifier[315,319] name="keep"
    params: Identifier[320,329] name="condition"
    body: BlockStatement[331,404]
      body[0]: IfStatement[334,371]
        test: Identifier[338,347] name="condition"
        consequent: FunctionDeclaration[349,371]
          id: Identifier[358,366] name="existing"
          body: BlockStatement[369,371]
      body[1]: ExpressionStatement[373,402]
        expression: CallExpression[373,401]
          callee: MemberExpression[373,384]
            object: Identifier[373,380] name="console"
            property: Identifier[381,384] name="log"
          arguments: UnaryExpression[385,400] prefix operator="typeof"
            argument: Identifier[392,400] name="existing"
  body[4]: ExpressionStatement[405,417]
    expression: CallExpression[405,416]
      callee: Identifier[405,409] name="keep"
      arguments: Literal[410,415] value=false raw="false"
  body[5]: ExpressionStatement[418,429]
    expression: CallExpression[418,428]
      callee: Identifier[418,422] name="keep"
      arguments: Literal[423,427] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (15:27)
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function keep(condition){if(condition)function existing(){}console.log(typeof existing)}Object.defineProperty(globalThis,"ready",{get:()=>(console.log("test"),!0)}),Object.defineProperty(globalThis,"available",{get:()=>(console.log("branch"),!0)}),!globalThis.ready||globalThis.available,keep(!1),keep(!0);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function keep(e){if(e)function n(){}console.log(typeof n)}Object.defineProperty(globalThis,"ready",{get:()=>(console.log("test"),!0)}),Object.defineProperty(globalThis,"available",{get:()=>(console.log("branch"),!0)}),!globalThis.ready||globalThis.available,keep(!1),keep(!0);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function keep(condition){if(condition)function existing(){}console.log(typeof existing)}Object.defineProperty(globalThis,"ready",{get:()=>(console.log("test"),!0)}),Object.defineProperty(globalThis,"available",{get:()=>(console.log("branch"),!0)}),!globalThis.ready||globalThis.available,keep(!1),keep(!0);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
function e(e){if(e)function n(){}console.log(typeof n)}Object.defineProperty(globalThis,"ready",{get:()=>(console.log("test"),!0)}),Object.defineProperty(globalThis,"available",{get:()=>(console.log("branch"),!0)}),!globalThis.ready||globalThis.available,e(!1),e(!0);
```
