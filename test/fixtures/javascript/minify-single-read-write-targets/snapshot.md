## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,127|75,127|73,75]// var[128,131] name[132,137] =[138,139] [[140,141] ][141,142] ;[142,143] function[144,152] name[153,158] ([158,159] name[159,163] )[163,164] {[165,166] try[168,171] {[172,173] return[176,182] string[183,193|184,192]="returned" ;[193,194] }[196,197] finally[198,205] {[206,207] name[210,215] .[215,216] name[216,220] ([220,221] string[221,230|222,229]="finally" )[230,231] ;[231,232] }[234,235] {[237,238] var[241,244] name[245,250] =[251,252] num[253,254] ;[254,255] while[258,263] ([264,265] name[265,269] ([269,270] )[270,271] &&[272,274] ++/--[275,277] name[277,282] </>/<=/>=[283,284] num[285,286] )[286,287] {[288,289] }[289,290] }[292,293] }[294,295] function[296,304] name[305,311] ([311,312] name[312,317] )[317,318] {[319,320] var[322,325] name[326,330] =[331,332] string[333,340|334,339]="first" ;[340,341] for[343,346] ([347,348] name[348,352] name[353,355] name[356,361] )[361,362] name[363,368] .[368,369] name[369,373] ([373,374] name[374,378] )[378,379] ;[379,380] }[381,382] function[383,391] name[392,404] ([404,405] name[405,409] )[409,410] {[411,412] var[414,417] name[418,422] =[423,424] num[425,426] ;[426,427] [[429,430] name[430,434] ][434,435] =[436,437] name[438,442] ;[442,443] name[445,450] .[450,451] name[451,455] ([455,456] name[456,460] )[460,461] ;[461,462] }[463,464] function[465,473] name[474,481] ([481,482] )[482,483] {[484,485] var[487,490] name[491,495] =[496,497] string[498,504|499,503]="kept" ;[504,505] return[507,513] delete[514,520] name[521,525] ;[525,526] }[527,528] name[529,536] .[536,537] name[537,540] ([540,541] name[541,546] ([546,547] ([547,548] )[548,549] =>[550,552] true[553,557] )[557,558] ,[558,559] name[560,566] ([566,567] [[567,568] string[568,571|569,570]="a" ,[571,572] string[573,576|574,575]="b" ][576,577] )[577,578] ,[578,579] name[580,592] ([592,593] [[593,594] num[594,595] ][595,596] )[596,597] ,[597,598] name[599,606] ([606,607] )[607,608] )[608,609] ;[609,610] name[611,618] .[618,619] name[619,622] ([622,623] name[623,628] .[628,629] name[629,633] ([633,634] )[634,635] )[635,636] ;[636,637] end=638
```

## parses: tree

```
Program[0,638] sourceType="script"
  body[0]: VariableDeclaration[128,143] kind="var"
    declarations: VariableDeclarator[132,142]
      id: Identifier[132,137] name="trace"
      init: ArrayExpression[140,142]
  body[1]: FunctionDeclaration[144,295]
    id: Identifier[153,158] name="after"
    params: Identifier[159,163] name="test"
    body: BlockStatement[165,295]
      body[0]: TryStatement[168,235]
        block: BlockStatement[172,197]
          body: ReturnStatement[176,194]
            argument: Literal[183,193] value="returned" raw="\"returned\""
        finalizer: BlockStatement[206,235]
          body: ExpressionStatement[210,232]
            expression: CallExpression[210,231]
              callee: MemberExpression[210,220]
                object: Identifier[210,215] name="trace"
                property: Identifier[216,220] name="push"
              arguments: Literal[221,230] value="finally" raw="\"finally\""
      body[1]: BlockStatement[237,293]
        body[0]: VariableDeclaration[241,255] kind="var"
          declarations: VariableDeclarator[245,254]
            id: Identifier[245,250] name="count"
            init: Literal[253,254] value=5 raw="5"
        body[1]: WhileStatement[258,290]
          test: LogicalExpression[265,286] operator="&&"
            left: CallExpression[265,271]
              callee: Identifier[265,269] name="test"
            right: BinaryExpression[275,286] operator=">"
              left: UpdateExpression[275,282] prefix operator="--"
                argument: Identifier[277,282] name="count"
              right: Literal[285,286] value=0 raw="0"
          body: BlockStatement[288,290]
  body[2]: FunctionDeclaration[296,382]
    id: Identifier[305,311] name="looped"
    params: Identifier[312,317] name="items"
    body: BlockStatement[319,382]
      body[0]: VariableDeclaration[322,341] kind="var"
        declarations: VariableDeclarator[326,340]
          id: Identifier[326,330] name="item"
          init: Literal[333,340] value="first" raw="\"first\""
      body[1]: ForOfStatement[343,380]
        left: Identifier[348,352] name="item"
        right: Identifier[356,361] name="items"
        body: ExpressionStatement[363,380]
          expression: CallExpression[363,379]
            callee: MemberExpression[363,373]
              object: Identifier[363,368] name="trace"
              property: Identifier[369,373] name="push"
            arguments: Identifier[374,378] name="item"
  body[3]: FunctionDeclaration[383,464]
    id: Identifier[392,404] name="destructured"
    params: Identifier[405,409] name="pair"
    body: BlockStatement[411,464]
      body[0]: VariableDeclaration[414,427] kind="var"
        declarations: VariableDeclarator[418,426]
          id: Identifier[418,422] name="head"
          init: Literal[425,426] value=0 raw="0"
      body[1]: ExpressionStatement[429,443]
        expression: AssignmentExpression[429,442] operator="="
          left: ArrayPattern[429,435]
            elements: Identifier[430,434] name="head"
          right: Identifier[438,442] name="pair"
      body[2]: ExpressionStatement[445,462]
        expression: CallExpression[445,461]
          callee: MemberExpression[445,455]
            object: Identifier[445,450] name="trace"
            property: Identifier[451,455] name="push"
          arguments: Identifier[456,460] name="head"
  body[4]: FunctionDeclaration[465,528]
    id: Identifier[474,481] name="deleted"
    body: BlockStatement[484,528]
      body[0]: VariableDeclaration[487,505] kind="var"
        declarations: VariableDeclarator[491,504]
          id: Identifier[491,495] name="name"
          init: Literal[498,504] value="kept" raw="\"kept\""
      body[1]: ReturnStatement[507,526]
        argument: UnaryExpression[514,525] prefix operator="delete"
          argument: Identifier[521,525] name="name"
  body[5]: ExpressionStatement[529,610]
    expression: CallExpression[529,609]
      callee: MemberExpression[529,540]
        object: Identifier[529,536] name="console"
        property: Identifier[537,540] name="log"
      arguments[0]: CallExpression[541,558]
        callee: Identifier[541,546] name="after"
        arguments: ArrowFunctionExpression[547,557] expression
          body: Literal[553,557] value=true raw="true"
      arguments[1]: CallExpression[560,578]
        callee: Identifier[560,566] name="looped"
        arguments: ArrayExpression[567,577]
          elements[0]: Literal[568,571] value="a" raw="\"a\""
          elements[1]: Literal[573,576] value="b" raw="\"b\""
      arguments[2]: CallExpression[580,597]
        callee: Identifier[580,592] name="destructured"
        arguments: ArrayExpression[593,596]
          elements: Literal[594,595] value=7 raw="7"
      arguments[3]: CallExpression[599,608]
        callee: Identifier[599,606] name="deleted"
  body[6]: ExpressionStatement[611,637]
    expression: CallExpression[611,636]
      callee: MemberExpression[611,622]
        object: Identifier[611,618] name="console"
        property: Identifier[619,622] name="log"
      arguments: CallExpression[623,635]
        callee: MemberExpression[623,633]
          object: Identifier[623,628] name="trace"
          property: Identifier[629,633] name="join"
```

## prints {"mode":"beautify"}: code

```
throws: Deleting local variable in strict mode (26:8)
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var trace=[];function after(test){try{return"returned"}finally{trace.push("finally")}}function looped(items){var item="first";for(item of items)trace.push(item)}function destructured(pair){var head=0;[head]=pair,trace.push(head)}function deleted(){return!1}console.log(after(()=>!0),looped(["a","b"]),destructured([7]),deleted()),console.log(trace.join());
```

## prints {"mode":"minify","compress":{"dead_code":false},"mangle":false}: code

```
var trace=[];function after(test){try{return"returned"}finally{trace.push("finally")}for(var count=5;test()&&--count>0;);}function looped(items){var item="first";for(item of items)trace.push(item)}function destructured(pair){var head=0;[head]=pair,trace.push(head)}function deleted(){return!1}console.log(after(()=>!0),looped(["a","b"]),destructured([7]),deleted());console.log(trace.join());
```
