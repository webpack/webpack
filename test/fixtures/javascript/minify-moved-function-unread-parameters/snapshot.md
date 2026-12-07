## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] name[11,18] )[18,19] {[20,21] function[23,31] name[32,38] ([38,39] name[39,44] ,[44,45] name[46,52] )[52,53] {[54,55] var[58,61] name[62,66] =[67,68] name[69,74] .[74,75] name[75,80] ([80,81] )[81,82] ;[82,83] try[86,89] {[90,91] name[95,99] .[99,100] name[100,104] ([104,105] num[105,106] )[106,107] ;[107,108] }[111,112] catch[113,118] ([119,120] name[120,125] )[125,126] {[127,128] }[128,129] return[132,138] name[139,143] ;[143,144] }[146,147] function[149,157] name[158,164] ([164,165] name[165,170] ,[170,171] name[172,178] )[178,179] {[180,181] try[184,187] {[188,189] name[193,198] .[198,199] name[199,203] ([203,204] name[204,213] .[213,214] name[214,220] )[220,221] ;[221,222] }[225,226] catch[227,232] ([233,234] name[234,239] )[239,240] {[241,242] }[242,243] return[246,252] name[253,258] ;[258,259] }[261,262] name[264,271] .[271,272] name[272,278] =[279,280] function[281,289] ([290,291] name[291,296] )[296,297] {[298,299] return[302,308] name[309,315] ([315,316] name[316,321] )[321,322] ;[322,323] }[325,326] ;[326,327] name[329,336] .[336,337] name[337,343] =[344,345] function[346,354] ([355,356] name[356,361] )[361,362] {[363,364] return[367,373] name[374,380] ([380,381] name[381,386] )[386,387] ;[387,388] }[390,391] ;[391,392] }[393,394] )[394,395] ([395,396] name[396,403] )[403,404] ;[404,405] name[406,413] .[413,414] name[414,417] ([417,418] name[418,425] .[425,426] name[426,432] ([432,433] [[433,434] num[434,435] ][435,436] )[436,437] ,[437,438] name[439,446] .[446,447] name[447,453] ([453,454] [[454,455] num[455,456] ][456,457] )[457,458] )[458,459] ;[459,460] end=461
```

## parses: tree

```
Program[0,461] sourceType="module"
  body[0]: ExpressionStatement[0,405]
    expression: CallExpression[0,404]
      callee: FunctionExpression[1,394]
        params: Identifier[11,18] name="exports"
        body: BlockStatement[20,394]
          body[0]: FunctionDeclaration[23,147]
            id: Identifier[32,38] name="settle"
            params[0]: Identifier[39,44] name="value"
            params[1]: Identifier[46,52] name="unused"
            body: BlockStatement[54,147]
              body[0]: VariableDeclaration[58,83] kind="var"
                declarations: VariableDeclarator[62,82]
                  id: Identifier[62,66] name="copy"
                  init: CallExpression[69,82]
                    callee: MemberExpression[69,80]
                      object: Identifier[69,74] name="value"
                      property: Identifier[75,80] name="slice"
              body[1]: TryStatement[86,129]
                block: BlockStatement[90,112]
                  body: ExpressionStatement[95,108]
                    expression: CallExpression[95,107]
                      callee: MemberExpression[95,104]
                        object: Identifier[95,99] name="copy"
                        property: Identifier[100,104] name="push"
                      arguments: Literal[105,106] value=1 raw="1"
                handler: CatchClause[113,129]
                  param: Identifier[120,125] name="error"
                  body: BlockStatement[127,129]
              body[2]: ReturnStatement[132,144]
                argument: Identifier[139,143] name="copy"
          body[1]: FunctionDeclaration[149,262]
            id: Identifier[158,164] name="counts"
            params[0]: Identifier[165,170] name="value"
            params[1]: Identifier[172,178] name="unused"
            body: BlockStatement[180,262]
              body[0]: TryStatement[184,243]
                block: BlockStatement[188,226]
                  body: ExpressionStatement[193,222]
                    expression: CallExpression[193,221]
                      callee: MemberExpression[193,203]
                        object: Identifier[193,198] name="value"
                        property: Identifier[199,203] name="push"
                      arguments: MemberExpression[204,220]
                        object: Identifier[204,213] name="arguments"
                        property: Identifier[214,220] name="length"
                handler: CatchClause[227,243]
                  param: Identifier[234,239] name="error"
                  body: BlockStatement[241,243]
              body[1]: ReturnStatement[246,259]
                argument: Identifier[253,258] name="value"
          body[2]: ExpressionStatement[264,327]
            expression: AssignmentExpression[264,326] operator="="
              left: MemberExpression[264,278]
                object: Identifier[264,271] name="exports"
                property: Identifier[272,278] name="settle"
              right: FunctionExpression[281,326]
                params: Identifier[291,296] name="value"
                body: BlockStatement[298,326]
                  body: ReturnStatement[302,323]
                    argument: CallExpression[309,322]
                      callee: Identifier[309,315] name="settle"
                      arguments: Identifier[316,321] name="value"
          body[3]: ExpressionStatement[329,392]
            expression: AssignmentExpression[329,391] operator="="
              left: MemberExpression[329,343]
                object: Identifier[329,336] name="exports"
                property: Identifier[337,343] name="counts"
              right: FunctionExpression[346,391]
                params: Identifier[356,361] name="value"
                body: BlockStatement[363,391]
                  body: ReturnStatement[367,388]
                    argument: CallExpression[374,387]
                      callee: Identifier[374,380] name="counts"
                      arguments: Identifier[381,386] name="value"
      arguments: Identifier[396,403] name="exports"
  body[1]: ExpressionStatement[406,460]
    expression: CallExpression[406,459]
      callee: MemberExpression[406,417]
        object: Identifier[406,413] name="console"
        property: Identifier[414,417] name="log"
      arguments[0]: CallExpression[418,437]
        callee: MemberExpression[418,432]
          object: Identifier[418,425] name="exports"
          property: Identifier[426,432] name="settle"
        arguments: ArrayExpression[433,436]
          elements: Literal[434,435] value=0 raw="0"
      arguments[1]: CallExpression[439,458]
        callee: MemberExpression[439,453]
          object: Identifier[439,446] name="exports"
          property: Identifier[447,453] name="counts"
        arguments: ArrayExpression[454,457]
          elements: Literal[455,456] value=0 raw="0"
```

## prints {"mode":"minify"}: code

```
(function(exports){function settle(value,unused){var copy=value.slice();try{copy.push(1)}catch(error){}return copy}function counts(value,unused){try{value.push(arguments.length)}catch(error){}return value}exports.settle=function(value){return settle(value)};exports.counts=function(value){return counts(value)}})(exports);console.log(exports.settle([0]),exports.counts([0]));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(exports){function counts(value,unused){try{value.push(arguments.length)}catch(error){}return value}exports.settle=function(value){return function(value){var copy=value.slice();try{copy.push(1)}catch(error){}return copy}(value)},exports.counts=function(value){return counts(value)}}(exports),console.log(exports.settle([0]),exports.counts([0]));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
!function(exports){function counts(value,unused){try{value.push(arguments.length)}catch{}return value}exports.settle=function(value){return function(value){var copy=value.slice();try{copy.push(1)}catch{}return copy}(value)},exports.counts=function(value){return counts(value)}}(exports),console.log(exports.settle([0]),exports.counts([0]));
```
