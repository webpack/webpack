## tokenizes: tokens

```
name[9,15] .[15,16] name[16,25] =[26,27] ([28,29] )[29,30] =>[31,33] name[34,41] .[41,42] name[42,45] ([45,46] string[46,52|47,51]="PASS" )[52,53] function[62,70] name[71,72] ([72,73] name[73,82] )[82,83] {[84,85] name[98,105] .[105,106] name[106,109] ([109,110] name[110,119] ==/!=/===/!==[120,123] name[124,133] ?[134,135] string[136,142|137,141]="PASS" :[143,144] string[145,151|146,150]="FAIL" )[151,152] name[165,178] ([178,179] )[179,180] ;[180,181] }[190,191] function[200,208] name[209,222] ([222,223] )[223,224] {[225,226] return[239,245] name[246,259] ([259,260] )[260,261] }[270,271] function[280,288] name[289,302] ([302,303] )[303,304] {[305,306] for[319,322] ([323,324] const[324,329] name[330,331] name[332,334] [[335,336] num[336,337] ][337,338] )[338,339] {[340,341] name[342,351] ([351,352] )[352,353] ;[353,354] return[355,361] ;[361,362] }[363,364] }[373,374] name[383,384] ([384,385] )[385,386] ;[386,387] end=392
```

## parses: tree

```
Program[0,392] sourceType="module"
  body[0]: ExpressionStatement[9,53]
    expression: AssignmentExpression[9,53] operator="="
      left: MemberExpression[9,25]
        object: Identifier[9,15] name="global"
        property: Identifier[16,25] name="same_name"
      right: ArrowFunctionExpression[28,53] expression
        body: CallExpression[34,53]
          callee: MemberExpression[34,45]
            object: Identifier[34,41] name="console"
            property: Identifier[42,45] name="log"
          arguments: Literal[46,52] value="PASS" raw="\"PASS\""
  body[1]: FunctionDeclaration[62,191]
    id: Identifier[71,72] name="$"
    params: Identifier[73,82] name="same_name"
    body: BlockStatement[84,191]
      body[0]: ExpressionStatement[98,152]
        expression: CallExpression[98,152]
          callee: MemberExpression[98,109]
            object: Identifier[98,105] name="console"
            property: Identifier[106,109] name="log"
          arguments: ConditionalExpression[110,151]
            test: BinaryExpression[110,133] operator="==="
              left: Identifier[110,119] name="same_name"
              right: Identifier[124,133] name="undefined"
            consequent: Literal[136,142] value="PASS" raw="\"PASS\""
            alternate: Literal[145,151] value="FAIL" raw="\"FAIL\""
      body[1]: ExpressionStatement[165,181]
        expression: CallExpression[165,180]
          callee: Identifier[165,178] name="indirection_1"
  body[2]: FunctionDeclaration[200,271]
    id: Identifier[209,222] name="indirection_1"
    body: BlockStatement[225,271]
      body: ReturnStatement[239,261]
        argument: CallExpression[246,261]
          callee: Identifier[246,259] name="indirection_2"
  body[3]: FunctionDeclaration[280,374]
    id: Identifier[289,302] name="indirection_2"
    body: BlockStatement[305,374]
      body: ForOfStatement[319,364]
        left: VariableDeclaration[324,331] kind="const"
          declarations: VariableDeclarator[330,331]
            id: Identifier[330,331] name="x"
        right: ArrayExpression[335,338]
          elements: Literal[336,337] value=1 raw="1"
        body: BlockStatement[340,364]
          body[0]: ExpressionStatement[342,354]
            expression: CallExpression[342,353]
              callee: Identifier[342,351] name="same_name"
          body[1]: ReturnStatement[355,362]
  body[4]: ExpressionStatement[383,387]
    expression: CallExpression[383,386]
      callee: Identifier[383,384] name="$"
```

## prints {"mode":"beautify"}: code

```
global.same_name = () => console.log("PASS");
function $(same_name) {
  console.log(same_name === undefined ? "PASS" : "FAIL");
  indirection_1();
}
function indirection_1() {
  return indirection_2();
}
function indirection_2() {
  for (const x of [1]) {
    same_name();
    return;
  }
}
$();
```

## prints {"mode":"minify"}: code

```
global.same_name=()=>console.log("PASS");function $(same_name){console.log(same_name===undefined?"PASS":"FAIL");indirection_1()}function indirection_1(){return indirection_2()}function indirection_2(){for(const x of[1]){same_name();return}}$();
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020}: code

```
global.same_name=()=>console.log(`PASS`);function $(n){console.log(n===void 0?`PASS`:`FAIL`),indirection_1()}function indirection_1(){return indirection_2()}function indirection_2(){for(let n of[1]){same_name();return}}$();
```

## prints {"mode":"copy"}: code

```

        global.same_name = () => console.log("PASS")
        function $(same_name) {
            console.log(same_name === undefined ? "PASS" : "FAIL")
            indirection_1();
        }
        function indirection_1() {
            return indirection_2()
        }
        function indirection_2() {
            for (const x of [1]) { same_name(); return; }
        }
        $();
    
```
