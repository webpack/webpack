## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] name[16,23] .[23,24] name[24,27] ([27,28] +/-[28,29] name[29,35] ([35,36] name[36,37] )[37,38] ,[38,39] name[39,40] +/-[40,41] name[41,47] ([47,48] name[48,49] )[49,50] ,[50,51] name[51,57] ([57,58] name[58,59] )[59,60] **[60,62] num[62,63] ,[63,64] name[64,70] ([70,71] name[71,72] )[72,73] .[73,74] name[74,82] ([82,83] )[83,84] )[84,85] ;[85,86] try[86,89] {[89,90] new[90,93] ([93,94] name[94,100] ([100,101] name[101,102] )[102,103] )[103,104] }[104,105] catch[105,110] ([110,111] name[111,112] )[112,113] {[113,114] name[114,121] .[121,122] name[122,125] ([125,126] name[126,127] .[127,128] name[128,132] )[132,133] }[133,134] try[134,137] {[137,138] name[138,144] ([144,145] name[145,146] )[146,147] ([147,148] )[148,149] }[149,150] catch[150,155] ([155,156] name[156,157] )[157,158] {[158,159] name[159,166] .[166,167] name[167,170] ([170,171] name[171,172] .[172,173] name[173,177] )[177,178] }[178,179] }[179,180] name[180,187] .[187,188] name[188,192] =[192,193] name[193,194] ;[194,195] name[195,196] ([196,197] num[197,198] ,[198,199] num[199,200] )[200,201] end=202
```

## parses: tree

```
Program[0,202] sourceType="module"
  body[0]: FunctionDeclaration[0,180]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="a"
    body: BlockStatement[15,180]
      body[0]: ExpressionStatement[16,86]
        expression: CallExpression[16,85]
          callee: MemberExpression[16,27]
            object: Identifier[16,23] name="console"
            property: Identifier[24,27] name="log"
          arguments[0]: UnaryExpression[28,38] prefix operator="+"
            argument: CallExpression[29,38]
              callee: Identifier[29,35] name="Number"
              arguments: Identifier[36,37] name="x"
          arguments[1]: BinaryExpression[39,50] operator="+"
            left: Identifier[39,40] name="a"
            right: CallExpression[41,50]
              callee: Identifier[41,47] name="Number"
              arguments: Identifier[48,49] name="x"
          arguments[2]: BinaryExpression[51,63] operator="**"
            left: CallExpression[51,60]
              callee: Identifier[51,57] name="Number"
              arguments: Identifier[58,59] name="x"
            right: Literal[62,63] value=2 raw="2"
          arguments[3]: CallExpression[64,84]
            callee: MemberExpression[64,82]
              object: CallExpression[64,73]
                callee: Identifier[64,70] name="Number"
                arguments: Identifier[71,72] name="x"
              property: Identifier[74,82] name="toString"
      body[1]: TryStatement[86,134]
        block: BlockStatement[89,105]
          body: ExpressionStatement[90,104]
            expression: NewExpression[90,104]
              callee: CallExpression[94,103]
                callee: Identifier[94,100] name="Number"
                arguments: Identifier[101,102] name="x"
        handler: CatchClause[105,134]
          param: Identifier[111,112] name="e"
          body: BlockStatement[113,134]
            body: ExpressionStatement[114,133]
              expression: CallExpression[114,133]
                callee: MemberExpression[114,125]
                  object: Identifier[114,121] name="console"
                  property: Identifier[122,125] name="log"
                arguments: MemberExpression[126,132]
                  object: Identifier[126,127] name="e"
                  property: Identifier[128,132] name="name"
      body[2]: TryStatement[134,179]
        block: BlockStatement[137,150]
          body: ExpressionStatement[138,149]
            expression: CallExpression[138,149]
              callee: CallExpression[138,147]
                callee: Identifier[138,144] name="Number"
                arguments: Identifier[145,146] name="x"
        handler: CatchClause[150,179]
          param: Identifier[156,157] name="e"
          body: BlockStatement[158,179]
            body: ExpressionStatement[159,178]
              expression: CallExpression[159,178]
                callee: MemberExpression[159,170]
                  object: Identifier[159,166] name="console"
                  property: Identifier[167,170] name="log"
                arguments: MemberExpression[171,177]
                  object: Identifier[171,172] name="e"
                  property: Identifier[173,177] name="name"
  body[1]: ExpressionStatement[180,195]
    expression: AssignmentExpression[180,194] operator="="
      left: MemberExpression[180,192]
        object: Identifier[180,187] name="console"
        property: Identifier[188,192] name="keep"
      right: Identifier[193,194] name="f"
  body[2]: ExpressionStatement[195,201]
    expression: CallExpression[195,201]
      callee: Identifier[195,196] name="f"
      arguments[0]: Literal[197,198] value=2 raw="2"
      arguments[1]: Literal[199,200] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function f(x, a) {
  console.log(+Number(x), a + Number(x), Number(x) ** 2, Number(x).toString());
  try {
    new (Number(x))();
  } catch (e) {
    console.log(e.name);
  }
  try {
    Number(x)();
  } catch (e) {
    console.log(e.name);
  }
}
console.keep = f;
f(2, 3);
```

## prints {"mode":"minify"}: code

```
function f(x,a){console.log(+Number(x),a+Number(x),Number(x)**2,Number(x).toString());try{new(Number(x))}catch(e){console.log(e.name)}try{Number(x)()}catch(e){console.log(e.name)}}console.keep=f;f(2,3);
```

## prints {"compress":{"defaults":false,"unsafe":true,"unsafe_math":true},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
function f(x,a){console.log(+Number(x),a+Number(x),Number(x)**2,Number(x).toString());try{new(Number(x))}catch(e){console.log(e.name)}try{Number(x)()}catch(e){console.log(e.name)}}console.keep=f;f(2,3);
```

## prints {"mode":"copy"}: code

```
function f(x,a){console.log(+Number(x),a+Number(x),Number(x)**2,Number(x).toString());try{new(Number(x))}catch(e){console.log(e.name)}try{Number(x)()}catch(e){console.log(e.name)}}console.keep=f;f(2,3)

```
