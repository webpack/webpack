## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] class[14,19] name[20,21] {[22,23] privateId[24,26|25,26]="x" =[27,28] num[29,30] ;[30,31] name[32,38] name[39,43] ([43,44] )[44,45] {[46,47] var[48,51] name[52,55] =[56,57] num[58,59] ;[59,60] try[61,64] {[65,66] return[67,73] name[74,77] .[77,78] privateId[78,80|79,80]="x" ;[80,81] }[82,83] catch[84,89] ([90,91] name[91,92] )[92,93] {[94,95] return[96,102] name[103,104] .[104,105] name[105,109] ;[109,110] }[111,112] }[113,114] name[115,121] name[122,127] ([127,128] )[128,129] {[130,131] var[132,135] name[136,142] =[143,144] num[145,147] ;[147,148] try[149,152] {[153,154] return[155,161] [[162,163] name[163,169] .[169,170] privateId[170,172|171,172]="x" ,[172,173] name[174,180] .[180,181] privateId[181,183|182,183]="x" ][183,184] ;[184,185] }[186,187] catch[188,193] ([194,195] name[195,196] )[196,197] {[198,199] return[200,206] name[207,208] .[208,209] name[209,213] ;[213,214] }[215,216] }[217,218] name[219,225] name[226,229] ([229,230] )[230,231] {[232,233] var[234,237] name[238,241] =[242,243] num[244,245] ;[245,246] return[247,253] privateId[254,256|255,256]="x" in[257,259] [[260,261] name[261,264] ][264,265] ;[265,266] }[267,268] }[269,270] name[271,274] .[274,275] name[275,279] ([279,280] name[280,281] .[281,282] name[282,286] ([286,287] )[287,288] ,[288,289] name[290,291] .[291,292] name[292,297] ([297,298] )[298,299] ,[299,300] name[301,302] .[302,303] name[303,306] ([306,307] )[307,308] )[308,309] ;[309,310] name[311,318] .[318,319] name[319,322] ([322,323] name[323,326] .[326,327] name[327,331] ([331,332] )[332,333] )[333,334] ;[334,335] end=336
```

## parses: tree

```
Program[0,336] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: ClassDeclaration[14,270]
    id: Identifier[20,21] name="C"
    body: ClassBody[22,270]
      body[0]: PropertyDefinition[24,31]
        key: PrivateIdentifier[24,26] name="x"
        value: Literal[29,30] value=1 raw="1"
      body[1]: MethodDefinition[32,114] static kind="method"
        key: Identifier[39,43] name="once"
        value: FunctionExpression[43,114]
          body: BlockStatement[46,114]
            body[0]: VariableDeclaration[48,60] kind="var"
              declarations: VariableDeclarator[52,59]
                id: Identifier[52,55] name="one"
                init: Literal[58,59] value=1 raw="1"
            body[1]: TryStatement[61,112]
              block: BlockStatement[65,83]
                body: ReturnStatement[67,81]
                  argument: MemberExpression[74,80]
                    object: Identifier[74,77] name="one"
                    property: PrivateIdentifier[78,80] name="x"
              handler: CatchClause[84,112]
                param: Identifier[91,92] name="e"
                body: BlockStatement[94,112]
                  body: ReturnStatement[96,110]
                    argument: MemberExpression[103,109]
                      object: Identifier[103,104] name="e"
                      property: Identifier[105,109] name="name"
      body[2]: MethodDefinition[115,218] static kind="method"
        key: Identifier[122,127] name="twice"
        value: FunctionExpression[127,218]
          body: BlockStatement[130,218]
            body[0]: VariableDeclaration[132,148] kind="var"
              declarations: VariableDeclarator[136,147]
                id: Identifier[136,142] name="twelve"
                init: Literal[145,147] value=12 raw="12"
            body[1]: TryStatement[149,216]
              block: BlockStatement[153,187]
                body: ReturnStatement[155,185]
                  argument: ArrayExpression[162,184]
                    elements[0]: MemberExpression[163,172]
                      object: Identifier[163,169] name="twelve"
                      property: PrivateIdentifier[170,172] name="x"
                    elements[1]: MemberExpression[174,183]
                      object: Identifier[174,180] name="twelve"
                      property: PrivateIdentifier[181,183] name="x"
              handler: CatchClause[188,216]
                param: Identifier[195,196] name="e"
                body: BlockStatement[198,216]
                  body: ReturnStatement[200,214]
                    argument: MemberExpression[207,213]
                      object: Identifier[207,208] name="e"
                      property: Identifier[209,213] name="name"
      body[3]: MethodDefinition[219,268] static kind="method"
        key: Identifier[226,229] name="has"
        value: FunctionExpression[229,268]
          body: BlockStatement[232,268]
            body[0]: VariableDeclaration[234,246] kind="var"
              declarations: VariableDeclarator[238,245]
                id: Identifier[238,241] name="one"
                init: Literal[244,245] value=1 raw="1"
            body[1]: ReturnStatement[247,266]
              argument: BinaryExpression[254,265] operator="in"
                left: PrivateIdentifier[254,256] name="x"
                right: ArrayExpression[260,265]
                  elements: Identifier[261,264] name="one"
  body[2]: ExpressionStatement[271,310]
    expression: CallExpression[271,309]
      callee: MemberExpression[271,279]
        object: Identifier[271,274] name="log"
        property: Identifier[275,279] name="push"
      arguments[0]: CallExpression[280,288]
        callee: MemberExpression[280,286]
          object: Identifier[280,281] name="C"
          property: Identifier[282,286] name="once"
      arguments[1]: CallExpression[290,299]
        callee: MemberExpression[290,297]
          object: Identifier[290,291] name="C"
          property: Identifier[292,297] name="twice"
      arguments[2]: CallExpression[301,308]
        callee: MemberExpression[301,306]
          object: Identifier[301,302] name="C"
          property: Identifier[303,306] name="has"
  body[3]: ExpressionStatement[311,335]
    expression: CallExpression[311,334]
      callee: MemberExpression[311,322]
        object: Identifier[311,318] name="console"
        property: Identifier[319,322] name="log"
      arguments: CallExpression[323,333]
        callee: MemberExpression[323,331]
          object: Identifier[323,326] name="log"
          property: Identifier[327,331] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
class C {
  #x=1;
  static once() {
    var one = 1;
    try {
      return one.#x;
    } catch (e) {
      return e.name;
    }
  }
  static twice() {
    var twelve = 12;
    try {
      return [twelve.#x, twelve.#x];
    } catch (e) {
      return e.name;
    }
  }
  static has() {
    var one = 1;
    return #x in [one];
  }
}
log.push(C.once(), C.twice(), C.has());
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];class C{#x=1;static once(){var one=1;try{return one.#x}catch(e){return e.name}}static twice(){var twelve=12;try{return[twelve.#x,twelve.#x]}catch(e){return e.name}}static has(){var one=1;return#x in[one]}}log.push(C.once(),C.twice(),C.has());console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];class C{#x=1;static once(){try{return 1..#x}catch(e){return e.name}}static twice(){try{return[12..#x,12..#x]}catch(e){return e.name}}static has(){return#x in[1]}}log.push(C.once(),C.twice(),C.has()),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = []; class C { #x = 1; static once() { var one = 1; try { return one.#x; } catch (e) { return e.name; } } static twice() { var twelve = 12; try { return [twelve.#x, twelve.#x]; } catch (e) { return e.name; } } static has() { var one = 1; return #x in [one]; } } log.push(C.once(), C.twice(), C.has()); console.log(log.join());

```
