## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,19] ,[19,20] name[21,22] )[22,23] {[24,25] var[27,30] name[31,32] =[33,34] name[35,36] ;[36,37] return[39,45] typeof[46,52] name[53,54] ;[54,55] }[56,57] function[58,66] name[67,74] ([74,75] )[75,76] {[77,78] var[80,83] name[84,85] =[86,87] name[88,107] ;[107,108] return[110,116] typeof[117,123] name[124,125] ;[125,126] }[127,128] function[129,137] name[138,145] ([145,146] name[146,147] )[147,148] {[149,150] var[152,155] name[156,157] =[158,159] name[160,161] ;[161,162] return[164,170] delete[171,177] name[178,179] ;[179,180] }[181,182] name[183,190] .[190,191] name[191,194] ([194,195] name[195,203] ([203,204] num[204,205] ,[205,206] string[207,210|208,209]="x" )[210,211] ,[211,212] name[213,221] ([221,222] num[222,223] )[223,224] )[224,225] ;[225,226] try[227,230] {[231,232] name[234,241] .[241,242] name[242,245] ([245,246] name[246,253] ([253,254] )[254,255] )[255,256] ;[256,257] }[258,259] catch[260,265] ([266,267] name[267,268] )[268,269] {[270,271] name[273,280] .[280,281] name[281,284] ([284,285] name[285,286] .[286,287] name[287,291] )[291,292] ;[292,293] }[294,295] name[296,303] .[303,304] name[304,307] ([307,308] name[308,315] ([315,316] num[316,317] )[317,318] )[318,319] ;[319,320] end=321
```

## parses: tree

```
Program[0,321] sourceType="script"
  body[0]: FunctionDeclaration[0,57]
    id: Identifier[9,17] name="declared"
    params[0]: Identifier[18,19] name="a"
    params[1]: Identifier[21,22] name="b"
    body: BlockStatement[24,57]
      body[0]: VariableDeclaration[27,37] kind="var"
        declarations: VariableDeclarator[31,36]
          id: Identifier[31,32] name="a"
          init: Identifier[35,36] name="b"
      body[1]: ReturnStatement[39,55]
        argument: UnaryExpression[46,54] prefix operator="typeof"
          argument: Identifier[53,54] name="a"
  body[1]: FunctionDeclaration[58,128]
    id: Identifier[67,74] name="missing"
    body: BlockStatement[77,128]
      body[0]: VariableDeclaration[80,108] kind="var"
        declarations: VariableDeclarator[84,107]
          id: Identifier[84,85] name="a"
          init: Identifier[88,107] name="notDeclaredAnywhere"
      body[1]: ReturnStatement[110,126]
        argument: UnaryExpression[117,125] prefix operator="typeof"
          argument: Identifier[124,125] name="a"
  body[2]: FunctionDeclaration[129,182]
    id: Identifier[138,145] name="removed"
    params: Identifier[146,147] name="b"
    body: BlockStatement[149,182]
      body[0]: VariableDeclaration[152,162] kind="var"
        declarations: VariableDeclarator[156,161]
          id: Identifier[156,157] name="a"
          init: Identifier[160,161] name="b"
      body[1]: ReturnStatement[164,180]
        argument: UnaryExpression[171,179] prefix operator="delete"
          argument: Identifier[178,179] name="a"
  body[3]: ExpressionStatement[183,226]
    expression: CallExpression[183,225]
      callee: MemberExpression[183,194]
        object: Identifier[183,190] name="console"
        property: Identifier[191,194] name="log"
      arguments[0]: CallExpression[195,211]
        callee: Identifier[195,203] name="declared"
        arguments[0]: Literal[204,205] value=0 raw="0"
        arguments[1]: Literal[207,210] value="x" raw="\"x\""
      arguments[1]: CallExpression[213,224]
        callee: Identifier[213,221] name="declared"
        arguments: Literal[222,223] value=0 raw="0"
  body[4]: TryStatement[227,295]
    block: BlockStatement[231,259]
      body: ExpressionStatement[234,257]
        expression: CallExpression[234,256]
          callee: MemberExpression[234,245]
            object: Identifier[234,241] name="console"
            property: Identifier[242,245] name="log"
          arguments: CallExpression[246,255]
            callee: Identifier[246,253] name="missing"
    handler: CatchClause[260,295]
      param: Identifier[267,268] name="e"
      body: BlockStatement[270,295]
        body: ExpressionStatement[273,293]
          expression: CallExpression[273,292]
            callee: MemberExpression[273,284]
              object: Identifier[273,280] name="console"
              property: Identifier[281,284] name="log"
            arguments: MemberExpression[285,291]
              object: Identifier[285,286] name="e"
              property: Identifier[287,291] name="name"
  body[5]: ExpressionStatement[296,320]
    expression: CallExpression[296,319]
      callee: MemberExpression[296,307]
        object: Identifier[296,303] name="console"
        property: Identifier[304,307] name="log"
      arguments: CallExpression[308,318]
        callee: Identifier[308,315] name="removed"
        arguments: Literal[316,317] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: Deleting local variable in strict mode (11:8)
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function declared(a,b){return typeof b}console.log(declared(0,"x"),declared());try{console.log(typeof(0,notDeclaredAnywhere))}catch(e){console.log(e.name)}console.log(!1);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function declared(a,b){return typeof b}function missing(){return typeof(0,notDeclaredAnywhere)}function removed(b){return!1}console.log(declared(0,"x"),declared(0));try{console.log(missing())}catch(e){console.log(e.name)}console.log(removed(1));
```

## prints {"mode":"minify","compress":{"module":true},"mangle":{"toplevel":true},"module":true}: code

```
throws: Deleting local variable in strict mode
```
