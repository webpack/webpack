## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,18] ,[18,19] name[20,25] ,[25,26] name[27,31] )[31,32] {[33,34] const[36,41] name[42,47] =[48,49] {[50,51] name[52,57] :[57,58] num[59,60] }[61,62] ;[62,63] if[65,67] ([68,69] !/~[69,70] !/~[70,71] name[71,76] [[76,77] name[77,81] ][81,82] )[82,83] name[84,89] ([89,90] )[90,91] ;[91,92] else[94,98] name[99,103] ([103,104] )[104,105] ;[105,106] }[107,108] function[109,117] name[118,125] ([125,126] name[126,127] ,[127,128] name[129,130] )[130,131] {[132,133] const[135,140] name[141,146] =[147,148] string[149,180|150,179]="1/;console.log('text ran');//" ;[180,181] if[183,185] ([186,187] !/~[187,188] !/~[188,189] ([189,190] {[190,191] name[192,193] :[193,194] num[195,198] }[199,200] /[201,202] name[203,208] )[208,209] )[209,210] name[211,212] ([212,213] )[213,214] ;[214,215] else[217,221] name[222,223] ([223,224] )[224,225] ;[225,226] }[227,228] name[229,233] ([233,234] string[234,241|235,240]="guest" ,[241,242] ([243,244] )[244,245] =>[246,248] name[249,256] .[256,257] name[257,260] ([260,261] string[261,268|262,267]="grant" )[268,269] ,[269,270] ([271,272] )[272,273] =>[274,276] name[277,284] .[284,285] name[285,288] ([288,289] string[289,295|290,294]="deny" )[295,296] )[296,297] ;[297,298] name[299,303] ([303,304] string[304,311|305,310]="admin" ,[311,312] ([313,314] )[314,315] =>[316,318] name[319,326] .[326,327] name[327,330] ([330,331] string[331,338|332,337]="grant" )[338,339] ,[339,340] ([341,342] )[342,343] =>[344,346] name[347,354] .[354,355] name[355,358] ([358,359] string[359,365|360,364]="deny" )[365,366] )[366,367] ;[367,368] name[369,376] ([376,377] ([377,378] )[378,379] =>[380,382] name[383,390] .[390,391] name[391,394] ([394,395] string[395,398|396,397]="a" )[398,399] ,[399,400] ([401,402] )[402,403] =>[404,406] name[407,414] .[414,415] name[415,418] ([418,419] string[419,422|420,421]="b" )[422,423] )[423,424] ;[424,425] end=426
```

## parses: tree

```
Program[0,426] sourceType="module"
  body[0]: FunctionDeclaration[0,108]
    id: Identifier[9,13] name="pick"
    params[0]: Identifier[14,18] name="role"
    params[1]: Identifier[20,25] name="grant"
    params[2]: Identifier[27,31] name="deny"
    body: BlockStatement[33,108]
      body[0]: VariableDeclaration[36,63] kind="const"
        declarations: VariableDeclarator[42,62]
          id: Identifier[42,47] name="roles"
          init: ObjectExpression[50,62]
            properties: Property[52,60] kind="init"
              key: Identifier[52,57] name="admin"
              value: Literal[59,60] value=1 raw="1"
      body[1]: IfStatement[65,106]
        test: UnaryExpression[69,82] prefix operator="!"
          argument: UnaryExpression[70,82] prefix operator="!"
            argument: MemberExpression[71,82] computed
              object: Identifier[71,76] name="roles"
              property: Identifier[77,81] name="role"
        consequent: ExpressionStatement[84,92]
          expression: CallExpression[84,91]
            callee: Identifier[84,89] name="grant"
        alternate: ExpressionStatement[99,106]
          expression: CallExpression[99,105]
            callee: Identifier[99,103] name="deny"
  body[1]: FunctionDeclaration[109,228]
    id: Identifier[118,125] name="measure"
    params[0]: Identifier[126,127] name="a"
    params[1]: Identifier[129,130] name="b"
    body: BlockStatement[132,228]
      body[0]: VariableDeclaration[135,181] kind="const"
        declarations: VariableDeclarator[141,180]
          id: Identifier[141,146] name="limit"
          init: Literal[149,180] value="1/;console.log('text ran');//" raw="\"1/;console.log('text ran');//\""
      body[1]: IfStatement[183,226]
        test: UnaryExpression[187,209] prefix operator="!"
          argument: UnaryExpression[188,209] prefix operator="!"
            argument: BinaryExpression[190,208] operator="/"
              left: ObjectExpression[190,200]
                properties: Property[192,198] kind="init"
                  key: Identifier[192,193] name="w"
                  value: Literal[195,198] value=800 raw="800"
              right: Identifier[203,208] name="limit"
        consequent: ExpressionStatement[211,215]
          expression: CallExpression[211,214]
            callee: Identifier[211,212] name="a"
        alternate: ExpressionStatement[222,226]
          expression: CallExpression[222,225]
            callee: Identifier[222,223] name="b"
  body[2]: ExpressionStatement[229,298]
    expression: CallExpression[229,297]
      callee: Identifier[229,233] name="pick"
      arguments[0]: Literal[234,241] value="guest" raw="\"guest\""
      arguments[1]: ArrowFunctionExpression[243,269] expression
        body: CallExpression[249,269]
          callee: MemberExpression[249,260]
            object: Identifier[249,256] name="console"
            property: Identifier[257,260] name="log"
          arguments: Literal[261,268] value="grant" raw="\"grant\""
      arguments[2]: ArrowFunctionExpression[271,296] expression
        body: CallExpression[277,296]
          callee: MemberExpression[277,288]
            object: Identifier[277,284] name="console"
            property: Identifier[285,288] name="log"
          arguments: Literal[289,295] value="deny" raw="\"deny\""
  body[3]: ExpressionStatement[299,368]
    expression: CallExpression[299,367]
      callee: Identifier[299,303] name="pick"
      arguments[0]: Literal[304,311] value="admin" raw="\"admin\""
      arguments[1]: ArrowFunctionExpression[313,339] expression
        body: CallExpression[319,339]
          callee: MemberExpression[319,330]
            object: Identifier[319,326] name="console"
            property: Identifier[327,330] name="log"
          arguments: Literal[331,338] value="grant" raw="\"grant\""
      arguments[2]: ArrowFunctionExpression[341,366] expression
        body: CallExpression[347,366]
          callee: MemberExpression[347,358]
            object: Identifier[347,354] name="console"
            property: Identifier[355,358] name="log"
          arguments: Literal[359,365] value="deny" raw="\"deny\""
  body[4]: ExpressionStatement[369,425]
    expression: CallExpression[369,424]
      callee: Identifier[369,376] name="measure"
      arguments[0]: ArrowFunctionExpression[377,399] expression
        body: CallExpression[383,399]
          callee: MemberExpression[383,394]
            object: Identifier[383,390] name="console"
            property: Identifier[391,394] name="log"
          arguments: Literal[395,398] value="a" raw="\"a\""
      arguments[1]: ArrowFunctionExpression[401,423] expression
        body: CallExpression[407,423]
          callee: MemberExpression[407,418]
            object: Identifier[407,414] name="console"
            property: Identifier[415,418] name="log"
          arguments: Literal[419,422] value="b" raw="\"b\""
```

## prints {"mode":"beautify"}: code

```
function pick(role, grant, deny) {
  const roles = { admin: 1 };
  if (!!roles[role]) grant(); else deny();
}
function measure(a, b) {
  const limit = "1/;console.log('text ran');//";
  if (!!({ w: 800 } / limit)) a(); else b();
}
pick("guest", () => console.log("grant"), () => console.log("deny"));
pick("admin", () => console.log("grant"), () => console.log("deny"));
measure(() => console.log("a"), () => console.log("b"));
```

## prints {"mode":"minify"}: code

```
function pick(role,grant,deny){const roles={admin:1};if(!!roles[role])grant();else deny()}function measure(a,b){const limit="1/;console.log('text ran');//";if(!!({w:800}/limit))a();else b()}pick("guest",()=>console.log("grant"),()=>console.log("deny"));pick("admin",()=>console.log("grant"),()=>console.log("deny"));measure(()=>console.log("a"),()=>console.log("b"));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function pick(o,e,n){({admin:1}[o])?e():n()}function measure(o,e){({w:800}/"1/;console.log('text ran');//")?o():e()}pick("guest",()=>console.log("grant"),()=>console.log("deny")),pick("admin",()=>console.log("grant"),()=>console.log("deny")),measure(()=>console.log("a"),()=>console.log("b"));
```

## prints {"mode":"copy"}: code

```
function pick(role, grant, deny) {
	const roles = { admin: 1 };
	if (!!roles[role]) grant();
	else deny();
}
function measure(a, b) {
	const limit = "1/;console.log('text ran');//";
	if (!!({ w: 800 } / limit)) a();
	else b();
}
pick("guest", () => console.log("grant"), () => console.log("deny"));
pick("admin", () => console.log("grant"), () => console.log("deny"));
measure(() => console.log("a"), () => console.log("b"));

```
