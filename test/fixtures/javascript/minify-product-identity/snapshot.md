## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,18] ,[18,19] name[20,21] )[21,22] {[23,24] return[26,32] [[33,34] name[34,35] *[36,37] num[38,42] *[43,44] num[45,46] ,[46,47] name[48,49] *[50,51] num[52,53] /[54,55] num[56,57] ,[57,58] num[59,60] /[61,62] ([63,64] name[64,65] *[66,67] num[68,69] *[70,71] num[72,73] )[73,74] ,[74,75] name[76,77] *[78,79] name[80,81] *[82,83] num[84,85] ][85,86] ;[86,87] }[88,89] for[90,93] ([94,95] const[95,100] name[101,102] name[103,105] [[106,107] +/-[107,108] num[108,109] ,[109,110] name[111,114] ,[114,115] name[116,124] ,[124,125] num[126,129] ,[129,130] {[131,132] name[133,140] ([140,141] )[141,142] {[143,144] name[145,152] .[152,153] name[153,156] ([156,157] string[157,166|158,165]="convert" )[166,167] ;[167,168] return[169,175] num[176,177] ;[177,178] }[179,180] }[181,182] ][182,183] )[183,184] {[185,186] name[188,195] .[195,196] name[196,199] ([199,200] name[200,207] ([207,208] name[208,209] ,[209,210] num[211,212] )[212,213] )[213,214] ;[214,215] }[216,217] try[218,221] {[222,223] name[225,232] .[232,233] name[233,236] ([236,237] num[237,239]=2n *[240,241] num[242,244]=3n *[245,246] num[247,248] )[248,249] ;[249,250] }[251,252] catch[253,258] ([259,260] name[260,265] )[265,266] {[267,268] name[270,277] .[277,278] name[278,281] ([281,282] name[282,287] .[287,288] name[288,292] )[292,293] ;[293,294] }[295,296] end=297
```

## parses: tree

```
Program[0,297] sourceType="module"
  body[0]: FunctionDeclaration[0,89]
    id: Identifier[9,16] name="product"
    params[0]: Identifier[17,18] name="x"
    params[1]: Identifier[20,21] name="y"
    body: BlockStatement[23,89]
      body: ReturnStatement[26,87]
        argument: ArrayExpression[33,86]
          elements[0]: BinaryExpression[34,46] operator="*"
            left: BinaryExpression[34,42] operator="*"
              left: Identifier[34,35] name="x"
              right: Literal[38,42] value=2.25 raw="2.25"
            right: Literal[45,46] value=1 raw="1"
          elements[1]: BinaryExpression[48,57] operator="/"
            left: BinaryExpression[48,53] operator="*"
              left: Identifier[48,49] name="x"
              right: Literal[52,53] value=3 raw="3"
            right: Literal[56,57] value=1 raw="1"
          elements[2]: BinaryExpression[59,74] operator="/"
            left: Literal[59,60] value=1 raw="1"
            right: BinaryExpression[64,73] operator="*"
              left: BinaryExpression[64,69] operator="*"
                left: Identifier[64,65] name="x"
                right: Literal[68,69] value=3 raw="3"
              right: Literal[72,73] value=1 raw="1"
          elements[3]: BinaryExpression[76,85] operator="*"
            left: BinaryExpression[76,81] operator="*"
              left: Identifier[76,77] name="x"
              right: Identifier[80,81] name="y"
            right: Literal[84,85] value=1 raw="1"
  body[1]: ForOfStatement[90,217]
    left: VariableDeclaration[95,102] kind="const"
      declarations: VariableDeclarator[101,102]
        id: Identifier[101,102] name="x"
    right: ArrayExpression[106,183]
      elements[0]: UnaryExpression[107,109] prefix operator="-"
        argument: Literal[108,109] value=0 raw="0"
      elements[1]: Identifier[111,114] name="NaN"
      elements[2]: Identifier[116,124] name="Infinity"
      elements[3]: Literal[126,129] value=0.1 raw="0.1"
      elements[4]: ObjectExpression[131,182]
        properties: Property[133,180] method kind="init"
          key: Identifier[133,140] name="valueOf"
          value: FunctionExpression[140,180]
            body: BlockStatement[143,180]
              body[0]: ExpressionStatement[145,168]
                expression: CallExpression[145,167]
                  callee: MemberExpression[145,156]
                    object: Identifier[145,152] name="console"
                    property: Identifier[153,156] name="log"
                  arguments: Literal[157,166] value="convert" raw="\"convert\""
              body[1]: ReturnStatement[169,178]
                argument: Literal[176,177] value=3 raw="3"
    body: BlockStatement[185,217]
      body: ExpressionStatement[188,215]
        expression: CallExpression[188,214]
          callee: MemberExpression[188,199]
            object: Identifier[188,195] name="console"
            property: Identifier[196,199] name="log"
          arguments: CallExpression[200,213]
            callee: Identifier[200,207] name="product"
            arguments[0]: Identifier[208,209] name="x"
            arguments[1]: Literal[211,212] value=2 raw="2"
  body[2]: TryStatement[218,296]
    block: BlockStatement[222,252]
      body: ExpressionStatement[225,250]
        expression: CallExpression[225,249]
          callee: MemberExpression[225,236]
            object: Identifier[225,232] name="console"
            property: Identifier[233,236] name="log"
          arguments: BinaryExpression[237,248] operator="*"
            left: BinaryExpression[237,244] operator="*"
              left: Literal[237,239] value=2n raw="2n"
              right: Literal[242,244] value=3n raw="3n"
            right: Literal[247,248] value=1 raw="1"
    handler: CatchClause[253,296]
      param: Identifier[260,265] name="error"
      body: BlockStatement[267,296]
        body: ExpressionStatement[270,294]
          expression: CallExpression[270,293]
            callee: MemberExpression[270,281]
              object: Identifier[270,277] name="console"
              property: Identifier[278,281] name="log"
            arguments: MemberExpression[282,292]
              object: Identifier[282,287] name="error"
              property: Identifier[288,292] name="name"
```

## prints {"mode":"beautify"}: code

```
function product(x, y) {
  return [x * 2.25 * 1, x * 3 / 1, 1 / (x * 3 * 1), x * y * 1];
}
for (
  const x of [
    -0,
    NaN,
    Infinity,
    .1,
    {
      valueOf() {
        console.log("convert");
        return 3;
      },
    }
  ]
) {
  console.log(product(x, 2));
}
try {
  console.log(2n * 3n * 1);
} catch (error) {
  console.log(error.name);
}
```

## prints {"mode":"minify"}: code

```
function product(x,y){return[x*2.25*1,x*3/1,1/(x*3*1),x*y*1]}for(const x of[-0,NaN,Infinity,.1,{valueOf(){console.log("convert");return 3}}]){console.log(product(x,2))}try{console.log(2n*3n*1)}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function product(x,y){return[x*2.25,x*3,1/(x*3),x*y*1]}for(let x of[-0,NaN,1/0,.1,{valueOf:()=>(console.log("convert"),3)}])console.log(product(x,2));try{console.log(6n*1)}catch(error){console.log(error.name)}
```

## prints {"mode":"copy"}: code

```
function product(x, y) {
	return [x * 2.25 * 1, x * 3 / 1, 1 / (x * 3 * 1), x * y * 1];
}
for (const x of [-0, NaN, Infinity, 0.1, { valueOf() { console.log("convert"); return 3; } }]) {
	console.log(product(x, 2));
}
try {
	console.log(2n * 3n * 1);
} catch (error) {
	console.log(error.name);
}

```
