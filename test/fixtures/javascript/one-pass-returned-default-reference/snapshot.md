## tokenizes: tokens

```
name[0,3] name[4,6] =[7,8] function[9,17] ([18,19] )[19,20] {[21,22] string[24,36|25,35]="use strict" ;[36,37] return[39,45] this[46,50] ;[50,51] }[52,53] ;[53,54] with[55,59] ([60,61] {[61,62] name[63,65] }[66,67] )[67,68] {[69,70] name[72,79] .[79,80] name[80,83] ([83,84] ([87,88] function[88,96] ([97,98] )[98,99] {[100,101] return[105,111] ([112,113] function[113,121] ([122,123] name[123,131] =[132,133] name[134,136] )[136,137] {[138,139] return[144,150] name[151,159] ;[159,160] }[164,165] )[165,166] ([166,167] )[167,168] ;[168,169] }[172,173] )[173,174] ([174,175] )[175,176] ([176,177] )[177,178] ==/!=/===/!==[179,182] void[183,187] num[188,189] )[191,192] ;[192,193] }[194,195] function[197,205] name[206,224] ([224,225] )[225,226] {[227,228] function[230,238] name[239,243] ([243,244] name[244,252] =[253,254] name[255,274] )[274,275] {[276,277] return[280,286] name[287,295] ;[295,296] }[298,299] function[301,309] name[310,317] ([317,318] )[318,319] {[320,321] return[324,330] name[331,335] ([335,336] )[336,337] ;[337,338] }[340,341] return[343,349] typeof[350,356] name[357,364] ([364,365] )[365,366] ;[366,367] }[368,369] try[370,373] {[374,375] name[377,384] .[384,385] name[385,388] ([388,389] name[389,407] ([407,408] )[408,409] )[409,410] ;[410,411] }[412,413] catch[414,419] ([420,421] name[421,426] )[426,427] {[428,429] name[431,438] .[438,439] name[439,442] ([442,443] name[443,448] .[448,449] name[449,453] )[453,454] ;[454,455] }[456,457] end=458
```

## parses: tree

```
Program[0,458] sourceType="script"
  body[0]: VariableDeclaration[0,54] kind="let"
    declarations: VariableDeclarator[4,53]
      id: Identifier[4,6] name="fn"
      init: FunctionExpression[9,53]
        body: BlockStatement[21,53]
          body[0]: ExpressionStatement[24,37] directive="use strict"
            expression: Literal[24,36] value="use strict" raw="\"use strict\""
          body[1]: ReturnStatement[39,51]
            argument: ThisExpression[46,50]
  body[1]: WithStatement[55,195]
    object: ObjectExpression[61,67]
      properties: Property[63,65] shorthand kind="init"
        key: Identifier[63,65] name="fn"
        value: Identifier[63,65] name="fn"
    body: BlockStatement[69,195]
      body: ExpressionStatement[72,193]
        expression: CallExpression[72,192]
          callee: MemberExpression[72,83]
            object: Identifier[72,79] name="console"
            property: Identifier[80,83] name="log"
          arguments: BinaryExpression[87,189] operator="==="
            left: CallExpression[87,178]
              callee: CallExpression[87,176]
                callee: FunctionExpression[88,173]
                  body: BlockStatement[100,173]
                    body: ReturnStatement[105,169]
                      argument: CallExpression[112,168]
                        callee: FunctionExpression[113,165]
                          params: AssignmentPattern[123,136]
                            left: Identifier[123,131] name="callback"
                            right: Identifier[134,136] name="fn"
                          body: BlockStatement[138,165]
                            body: ReturnStatement[144,160]
                              argument: Identifier[151,159] name="callback"
            right: UnaryExpression[183,189] prefix operator="void"
              argument: Literal[188,189] value=0 raw="0"
  body[2]: FunctionDeclaration[197,369]
    id: Identifier[206,224] name="missingDefaultType"
    body: BlockStatement[227,369]
      body[0]: FunctionDeclaration[230,299]
        id: Identifier[239,243] name="hook"
        params: AssignmentPattern[244,274]
          left: Identifier[244,252] name="callback"
          right: Identifier[255,274] name="missingDefaultValue"
        body: BlockStatement[276,299]
          body: ReturnStatement[280,296]
            argument: Identifier[287,295] name="callback"
      body[1]: FunctionDeclaration[301,341]
        id: Identifier[310,317] name="wrapper"
        body: BlockStatement[320,341]
          body: ReturnStatement[324,338]
            argument: CallExpression[331,337]
              callee: Identifier[331,335] name="hook"
      body[2]: ReturnStatement[343,367]
        argument: UnaryExpression[350,366] prefix operator="typeof"
          argument: CallExpression[357,366]
            callee: Identifier[357,364] name="wrapper"
  body[3]: TryStatement[370,457]
    block: BlockStatement[374,413]
      body: ExpressionStatement[377,411]
        expression: CallExpression[377,410]
          callee: MemberExpression[377,388]
            object: Identifier[377,384] name="console"
            property: Identifier[385,388] name="log"
          arguments: CallExpression[389,409]
            callee: Identifier[389,407] name="missingDefaultType"
    handler: CatchClause[414,457]
      param: Identifier[421,426] name="error"
      body: BlockStatement[428,457]
        body: ExpressionStatement[431,455]
          expression: CallExpression[431,454]
            callee: MemberExpression[431,442]
              object: Identifier[431,438] name="console"
              property: Identifier[439,442] name="log"
            arguments: MemberExpression[443,453]
              object: Identifier[443,448] name="error"
              property: Identifier[449,453] name="name"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (5:0)
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":false}: code

```
let fn=function(){"use strict";return this};with({fn:fn})console.log((0,fn)()===void 0);function missingDefaultType(){return typeof(0,missingDefaultValue)}try{console.log(missingDefaultType())}catch(error){console.log(error.name)}
```
