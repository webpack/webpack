## tokenizes: tokens

```
try[0,3] {[4,5] const[7,12] {[13,14] name[15,24] :[24,25] name[26,27] =[28,29] num[30,31] }[32,33] =[34,35] ([36,37] )[37,38] =>[39,41] {[42,43] }[43,44] ;[44,45] }[46,47] catch[48,53] ([54,55] name[55,56] )[56,57] {[58,59] name[61,68] .[68,69] name[69,72] ([72,73] string[73,91|74,90]="arguments throws" )[91,92] ;[92,93] }[94,95] try[96,99] {[100,101] const[103,108] {[109,110] name[111,117] }[118,119] =[120,121] class[122,127] {[128,129] }[129,130] ;[130,131] }[132,133] catch[134,139] ([140,141] name[141,142] )[142,143] {[144,145] name[147,154] .[154,155] name[155,158] ([158,159] string[159,174|160,173]="caller throws" )[174,175] ;[175,176] }[177,178] function[179,187] name[188,192] ([192,193] {[193,194] name[195,204] :[204,205] name[206,212] ,[212,213] name[214,218] }[219,220] )[220,221] {[222,223] name[225,232] .[232,233] name[233,236] ([236,237] name[237,241] )[241,242] ;[242,243] }[244,245] try[246,249] {[250,251] name[253,257] ([257,258] ([258,259] )[259,260] =>[261,263] {[264,265] }[265,266] )[266,267] ;[267,268] }[269,270] catch[271,276] ([277,278] name[278,279] )[279,280] {[281,282] name[284,291] .[291,292] name[292,295] ([295,296] string[296,314|297,313]="parameter throws" )[314,315] ;[315,316] }[317,318] end=319
```

## parses: tree

```
Program[0,319] sourceType="module"
  body[0]: TryStatement[0,95]
    block: BlockStatement[4,47]
      body: VariableDeclaration[7,45] kind="const"
        declarations: VariableDeclarator[13,44]
          id: ObjectPattern[13,33]
            properties: Property[15,31] kind="init"
              key: Identifier[15,24] name="arguments"
              value: AssignmentPattern[26,31]
                left: Identifier[26,27] name="a"
                right: Literal[30,31] value=0 raw="0"
          init: ArrowFunctionExpression[36,44]
            body: BlockStatement[42,44]
    handler: CatchClause[48,95]
      param: Identifier[55,56] name="e"
      body: BlockStatement[58,95]
        body: ExpressionStatement[61,93]
          expression: CallExpression[61,92]
            callee: MemberExpression[61,72]
              object: Identifier[61,68] name="console"
              property: Identifier[69,72] name="log"
            arguments: Literal[73,91] value="arguments throws" raw="\"arguments throws\""
  body[1]: TryStatement[96,178]
    block: BlockStatement[100,133]
      body: VariableDeclaration[103,131] kind="const"
        declarations: VariableDeclarator[109,130]
          id: ObjectPattern[109,119]
            properties: Property[111,117] shorthand kind="init"
              key: Identifier[111,117] name="caller"
              value: Identifier[111,117] name="caller"
          init: ClassExpression[122,130]
            body: ClassBody[128,130]
    handler: CatchClause[134,178]
      param: Identifier[141,142] name="e"
      body: BlockStatement[144,178]
        body: ExpressionStatement[147,176]
          expression: CallExpression[147,175]
            callee: MemberExpression[147,158]
              object: Identifier[147,154] name="console"
              property: Identifier[155,158] name="log"
            arguments: Literal[159,174] value="caller throws" raw="\"caller throws\""
  body[2]: FunctionDeclaration[179,245]
    id: Identifier[188,192] name="take"
    params: ObjectPattern[193,220]
      properties[0]: Property[195,212] kind="init"
        key: Identifier[195,204] name="arguments"
        value: Identifier[206,212] name="unused"
      properties[1]: Property[214,218] shorthand kind="init"
        key: Identifier[214,218] name="kept"
        value: Identifier[214,218] name="kept"
    body: BlockStatement[222,245]
      body: ExpressionStatement[225,243]
        expression: CallExpression[225,242]
          callee: MemberExpression[225,236]
            object: Identifier[225,232] name="console"
            property: Identifier[233,236] name="log"
          arguments: Identifier[237,241] name="kept"
  body[3]: TryStatement[246,318]
    block: BlockStatement[250,270]
      body: ExpressionStatement[253,268]
        expression: CallExpression[253,267]
          callee: Identifier[253,257] name="take"
          arguments: ArrowFunctionExpression[258,266]
            body: BlockStatement[264,266]
    handler: CatchClause[271,318]
      param: Identifier[278,279] name="e"
      body: BlockStatement[281,318]
        body: ExpressionStatement[284,316]
          expression: CallExpression[284,315]
            callee: MemberExpression[284,295]
              object: Identifier[284,291] name="console"
              property: Identifier[292,295] name="log"
            arguments: Literal[296,314] value="parameter throws" raw="\"parameter throws\""
```

## prints {"mode":"beautify"}: code

```
try {
  const { arguments: a = 0 } = () => {};
} catch (e) {
  console.log("arguments throws");
}
try {
  const { caller } = class {};
} catch (e) {
  console.log("caller throws");
}
function take({ arguments: unused, kept }) {
  console.log(kept);
}
try {
  take(() => {});
} catch (e) {
  console.log("parameter throws");
}
```

## prints {"mode":"minify"}: code

```
try{const{arguments:a=0}=()=>{}}catch(e){console.log("arguments throws")}try{const{caller}=class{}}catch(e){console.log("caller throws")}function take({arguments:unused,kept}){console.log(kept)}try{take(()=>{})}catch(e){console.log("parameter throws")}
```

## prints {"mode":"minify","compress":{"toplevel":true,"pure_getters":true},"mangle":false}: code

```
try{let{arguments:a=0}=()=>{}}catch(e){console.log("arguments throws")}try{let{caller}=class{}}catch(e){console.log("caller throws")}try{(function({arguments:unused,kept}){console.log(kept)})(()=>{})}catch(e){console.log("parameter throws")}
```

## prints {"mode":"minify","compress":{"pure_getters":true},"mangle":false}: code

```
try{let{arguments:a=0}=()=>{}}catch(e){console.log("arguments throws")}try{let{caller}=class{}}catch(e){console.log("caller throws")}function take({arguments:unused,kept}){console.log(kept)}try{take(()=>{})}catch(e){console.log("parameter throws")}
```

## prints {"mode":"copy"}: code

```
try {
	const { arguments: a = 0 } = () => {};
} catch (e) {
	console.log("arguments throws");
}
try {
	const { caller } = class {};
} catch (e) {
	console.log("caller throws");
}
function take({ arguments: unused, kept }) {
	console.log(kept);
}
try {
	take(() => {});
} catch (e) {
	console.log("parameter throws");
}

```
