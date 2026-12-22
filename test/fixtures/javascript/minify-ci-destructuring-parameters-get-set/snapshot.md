## tokenizes: tokens

```
function[9,17] name[18,29] ([29,30] {[30,31] name[32,35] =[36,37] string[38,44|39,43]="PASS" }[45,46] )[46,47] {[48,49] return[50,56] name[57,60] }[61,62] function[71,79] name[80,91] ([91,92] {[92,93] name[94,97] =[98,99] string[100,106|101,105]="PASS" }[107,108] )[108,109] {[110,111] return[112,118] name[119,122] }[123,124] const[133,138] name[139,156] =[157,158] ([159,160] {[160,161] name[162,165] =[166,167] string[168,174|169,173]="PASS" }[175,176] )[176,177] =>[178,180] {[181,182] return[183,189] name[190,193] }[194,195] const[204,209] name[210,227] =[228,229] ([230,231] {[231,232] name[233,236] =[237,238] string[239,245|240,244]="PASS" }[246,247] )[247,248] =>[249,251] {[252,253] return[254,260] name[261,264] }[265,266] name[276,283] .[283,284] name[284,287] ([287,288] name[288,299] ([299,300] {[300,301] }[301,302] )[302,303] )[303,304] name[313,320] .[320,321] name[321,324] ([324,325] name[325,336] ([336,337] {[337,338] }[338,339] )[339,340] )[340,341] name[350,357] .[357,358] name[358,361] ([361,362] name[362,379] ([379,380] {[380,381] }[381,382] )[382,383] )[383,384] name[393,400] .[400,401] name[401,404] ([404,405] name[405,422] ([422,423] {[423,424] }[424,425] )[425,426] )[426,427] end=432
```

## parses: tree

```
Program[0,432] sourceType="module"
  body[0]: FunctionDeclaration[9,62]
    id: Identifier[18,29] name="default_get"
    params: ObjectPattern[30,46]
      properties: Property[32,44] shorthand kind="init"
        key: Identifier[32,35] name="get"
        value: AssignmentPattern[32,44]
          left: Identifier[32,35] name="get"
          right: Literal[38,44] value="PASS" raw="\"PASS\""
    body: BlockStatement[48,62]
      body: ReturnStatement[50,60]
        argument: Identifier[57,60] name="get"
  body[1]: FunctionDeclaration[71,124]
    id: Identifier[80,91] name="default_set"
    params: ObjectPattern[92,108]
      properties: Property[94,106] shorthand kind="init"
        key: Identifier[94,97] name="set"
        value: AssignmentPattern[94,106]
          left: Identifier[94,97] name="set"
          right: Literal[100,106] value="PASS" raw="\"PASS\""
    body: BlockStatement[110,124]
      body: ReturnStatement[112,122]
        argument: Identifier[119,122] name="set"
  body[2]: VariableDeclaration[133,195] kind="const"
    declarations: VariableDeclarator[139,195]
      id: Identifier[139,156] name="default_get_arrow"
      init: ArrowFunctionExpression[159,195]
        params: ObjectPattern[160,176]
          properties: Property[162,174] shorthand kind="init"
            key: Identifier[162,165] name="get"
            value: AssignmentPattern[162,174]
              left: Identifier[162,165] name="get"
              right: Literal[168,174] value="PASS" raw="\"PASS\""
        body: BlockStatement[181,195]
          body: ReturnStatement[183,193]
            argument: Identifier[190,193] name="get"
  body[3]: VariableDeclaration[204,266] kind="const"
    declarations: VariableDeclarator[210,266]
      id: Identifier[210,227] name="default_set_arrow"
      init: ArrowFunctionExpression[230,266]
        params: ObjectPattern[231,247]
          properties: Property[233,245] shorthand kind="init"
            key: Identifier[233,236] name="set"
            value: AssignmentPattern[233,245]
              left: Identifier[233,236] name="set"
              right: Literal[239,245] value="PASS" raw="\"PASS\""
        body: BlockStatement[252,266]
          body: ReturnStatement[254,264]
            argument: Identifier[261,264] name="set"
  body[4]: ExpressionStatement[276,304]
    expression: CallExpression[276,304]
      callee: MemberExpression[276,287]
        object: Identifier[276,283] name="console"
        property: Identifier[284,287] name="log"
      arguments: CallExpression[288,303]
        callee: Identifier[288,299] name="default_get"
        arguments: ObjectExpression[300,302]
  body[5]: ExpressionStatement[313,341]
    expression: CallExpression[313,341]
      callee: MemberExpression[313,324]
        object: Identifier[313,320] name="console"
        property: Identifier[321,324] name="log"
      arguments: CallExpression[325,340]
        callee: Identifier[325,336] name="default_set"
        arguments: ObjectExpression[337,339]
  body[6]: ExpressionStatement[350,384]
    expression: CallExpression[350,384]
      callee: MemberExpression[350,361]
        object: Identifier[350,357] name="console"
        property: Identifier[358,361] name="log"
      arguments: CallExpression[362,383]
        callee: Identifier[362,379] name="default_get_arrow"
        arguments: ObjectExpression[380,382]
  body[7]: ExpressionStatement[393,427]
    expression: CallExpression[393,427]
      callee: MemberExpression[393,404]
        object: Identifier[393,400] name="console"
        property: Identifier[401,404] name="log"
      arguments: CallExpression[405,426]
        callee: Identifier[405,422] name="default_set_arrow"
        arguments: ObjectExpression[423,425]
```

## prints {"mode":"beautify"}: code

```
function default_get({ get = "PASS" }) {
  return get;
}
function default_set({ set = "PASS" }) {
  return set;
}
const default_get_arrow = ({ get = "PASS" }) => get;
const default_set_arrow = ({ set = "PASS" }) => set;

console.log(default_get({}));
console.log(default_set({}));
console.log(default_get_arrow({}));
console.log(default_set_arrow({}));
```

## prints {"mode":"minify"}: code

```
function default_get({get="PASS"}){return get}function default_set({set="PASS"}){return set}const default_get_arrow=({get="PASS"})=>get;const default_set_arrow=({set="PASS"})=>set;console.log(default_get({}));console.log(default_set({}));console.log(default_get_arrow({}));console.log(default_set_arrow({}));
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020}: code

```
function default_get({get:e=`PASS`}){return e}function default_set({set:e=`PASS`}){return e}const default_get_arrow=({get:e=`PASS`})=>e,default_set_arrow=({set:e=`PASS`})=>e;console.log(default_get({})),console.log(default_set({})),console.log(default_get_arrow({})),console.log(default_set_arrow({}));
```

## prints {"mode":"copy"}: code

```

        function default_get({ get = "PASS" }) { return get }
        function default_set({ set = "PASS" }) { return set }
        const default_get_arrow = ({ get = "PASS" }) => { return get }
        const default_set_arrow = ({ set = "PASS" }) => { return set }

        console.log(default_get({}))
        console.log(default_set({}))
        console.log(default_get_arrow({}))
        console.log(default_set_arrow({}))
    
```
