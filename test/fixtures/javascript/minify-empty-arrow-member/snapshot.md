## tokenizes: tokens

```
export[0,6] name[7,12] function[13,21] name[22,29] ([29,30] )[30,31] {[32,33] name[36,39] name[40,45] ;[45,46] const[49,54] name[55,60] =[61,62] ([63,64] )[64,65] =>[66,68] {[69,70] }[70,71] ;[71,72] name[75,80] =[81,82] name[83,88] name[89,93] ([93,94] )[94,95] ;[95,96] name[99,104] name[105,110] ([110,111] )[111,112] .[112,113] name[113,117] ([117,118] ([118,119] )[119,120] =>[121,123] name[124,131] ([131,132] name[132,137] )[137,138] )[138,139] ;[139,140] }[141,142] export[143,149] function[150,158] name[159,164] ([164,165] )[165,166] {[167,168] const[171,176] name[177,182] =[183,184] ([185,186] )[186,187] =>[188,190] {[191,192] }[192,193] ;[193,194] return[197,203] name[204,209] ([209,210] )[210,211] .[211,212] name[212,216] ([216,217] name[217,224] )[224,225] ;[225,226] }[227,228] export[229,235] function[236,244] name[245,251] ([251,252] )[252,253] {[254,255] return[256,262] ([263,264] ([264,265] )[265,266] =>[267,269] {[270,271] }[271,272] )[272,273] ([273,274] )[274,275] .[275,276] name[276,281] ;[281,282] }[283,284] export[285,291] function[292,300] name[301,313] ([313,314] )[314,315] {[316,317] return[318,324] ([325,326] name[326,331] ([332,333] )[333,334] =>[335,337] {[338,339] }[339,340] )[340,341] ([341,342] )[342,343] .[343,344] name[344,348] ([348,349] name[349,356] )[356,357] ;[357,358] }[359,360] export[361,367] function[368,376] name[377,385] ([385,386] )[386,387] {[388,389] return[390,396] ([397,398] ([398,399] name[399,405] )[405,406] =>[407,409] {[410,411] }[411,412] )[412,413] ([413,414] name[414,420] ([420,421] )[421,422] )[422,423] .[423,424] name[424,428] ([428,429] name[429,436] )[436,437] ;[437,438] }[439,440] end=441
```

## parses: tree

```
Program[0,441] sourceType="module"
  body[0]: ExportNamedDeclaration[0,142]
    declaration: FunctionDeclaration[7,142] async
      id: Identifier[22,29] name="awaited"
      body: BlockStatement[32,142]
        body[0]: VariableDeclaration[36,46] kind="let"
          declarations: VariableDeclarator[40,45]
            id: Identifier[40,45] name="value"
        body[1]: VariableDeclaration[49,72] kind="const"
          declarations: VariableDeclarator[55,71]
            id: Identifier[55,60] name="empty"
            init: ArrowFunctionExpression[63,71]
              body: BlockStatement[69,71]
        body[2]: ExpressionStatement[75,96]
          expression: AssignmentExpression[75,95] operator="="
            left: Identifier[75,80] name="value"
            right: AwaitExpression[83,95]
              argument: CallExpression[89,95]
                callee: Identifier[89,93] name="load"
        body[3]: ExpressionStatement[99,140]
          expression: AwaitExpression[99,139]
            argument: CallExpression[105,139]
              callee: MemberExpression[105,117]
                object: CallExpression[105,112]
                  callee: Identifier[105,110] name="empty"
                property: Identifier[113,117] name="then"
              arguments: ArrowFunctionExpression[118,138] expression
                body: CallExpression[124,138]
                  callee: Identifier[124,131] name="consume"
                  arguments: Identifier[132,137] name="value"
  body[1]: ExportNamedDeclaration[143,228]
    declaration: FunctionDeclaration[150,228]
      id: Identifier[159,164] name="named"
      body: BlockStatement[167,228]
        body[0]: VariableDeclaration[171,194] kind="const"
          declarations: VariableDeclarator[177,193]
            id: Identifier[177,182] name="empty"
            init: ArrowFunctionExpression[185,193]
              body: BlockStatement[191,193]
        body[1]: ReturnStatement[197,226]
          argument: CallExpression[204,225]
            callee: MemberExpression[204,216]
              object: CallExpression[204,211]
                callee: Identifier[204,209] name="empty"
              property: Identifier[212,216] name="then"
            arguments: Identifier[217,224] name="consume"
  body[2]: ExportNamedDeclaration[229,284]
    declaration: FunctionDeclaration[236,284]
      id: Identifier[245,251] name="direct"
      body: BlockStatement[254,284]
        body: ReturnStatement[256,282]
          argument: MemberExpression[263,281]
            object: CallExpression[263,275]
              callee: ArrowFunctionExpression[264,272]
                body: BlockStatement[270,272]
            property: Identifier[276,281] name="value"
  body[3]: ExportNamedDeclaration[285,360]
    declaration: FunctionDeclaration[292,360]
      id: Identifier[301,313] name="asynchronous"
      body: BlockStatement[316,360]
        body: ReturnStatement[318,358]
          argument: CallExpression[325,357]
            callee: MemberExpression[325,348]
              object: CallExpression[325,343]
                callee: ArrowFunctionExpression[326,340] async
                  body: BlockStatement[338,340]
              property: Identifier[344,348] name="then"
            arguments: Identifier[349,356] name="consume"
  body[4]: ExportNamedDeclaration[361,440]
    declaration: FunctionDeclaration[368,440]
      id: Identifier[377,385] name="argument"
      body: BlockStatement[388,440]
        body: ReturnStatement[390,438]
          argument: CallExpression[397,437]
            callee: MemberExpression[397,428]
              object: CallExpression[397,423]
                callee: ArrowFunctionExpression[398,412]
                  params: Identifier[399,405] name="unused"
                  body: BlockStatement[410,412]
                arguments: CallExpression[414,422]
                  callee: Identifier[414,420] name="effect"
              property: Identifier[424,428] name="then"
            arguments: Identifier[429,436] name="consume"
```

## prints {"mode":"beautify"}: code

```
export async function awaited() {
  let value;
  const empty = () => {};
  value = await load();
  await empty().then(() => consume(value));
}
export function named() {
  const empty = () => {};
  return empty().then(consume);
}
export function direct() {
  return (() => {})().value;
}
export function asynchronous() {
  return (async () => {})().then(consume);
}
export function argument() {
  return ((unused) => {})(effect()).then(consume);
}
```

## prints {"mode":"minify"}: code

```
export async function awaited(){let value;const empty=()=>{};value=await load();await empty().then(()=>consume(value))}export function named(){const empty=()=>{};return empty().then(consume)}export function direct(){return(()=>{})().value}export function asynchronous(){return(async()=>{})().then(consume)}export function argument(){return(unused=>{})(effect()).then(consume)}
```

## prints {"mode":"minify","module":true,"compress":{},"mangle":false}: code

```
export async function awaited(){let value;value=await load(),await(()=>{})().then(()=>consume(value))}export function named(){return(()=>{})().then(consume)}export function direct(){return(()=>{})().value}export function asynchronous(){return(async()=>{})().then(consume)}export function argument(){return(void effect()).then(consume)}
```

## prints {"mode":"minify","module":true,"compress":{},"mangle":true}: code

```
export async function awaited(){let e;e=await load(),await(()=>{})().then(()=>consume(e))}export function named(){return(()=>{})().then(consume)}export function direct(){return(()=>{})().value}export function asynchronous(){return(async()=>{})().then(consume)}export function argument(){return(void effect()).then(consume)}
```

## prints {"mode":"minify","module":true,"compress":{"inline":false},"mangle":false}: code

```
export async function awaited(){let value,empty=()=>{};value=await load(),await empty().then(()=>consume(value))}export function named(){return(void 0).then(consume)}export function direct(){return(void 0).value}export function asynchronous(){return(async()=>{})().then(consume)}export function argument(){return(void effect()).then(consume)}
```

## prints {"mode":"minify","module":true,"compress":{"reduce_vars":false},"mangle":false}: code

```
export async function awaited(){let value;value=await load(),await(()=>{})().then(()=>consume(value))}export function named(){return(()=>{})().then(consume)}export function direct(){return(()=>{})().value}export function asynchronous(){return(async()=>{})().then(consume)}export function argument(){return(void effect()).then(consume)}
```

## prints {"mode":"minify","module":true,"compress":false,"mangle":false}: code

```
export async function awaited(){let value;const empty=()=>{};value=await load();await empty().then(()=>consume(value))}export function named(){const empty=()=>{};return empty().then(consume)}export function direct(){return(()=>{})().value}export function asynchronous(){return(async()=>{})().then(consume)}export function argument(){return(unused=>{})(effect()).then(consume)}
```

## prints {"mode":"copy"}: code

```
export async function awaited() {
  let value;
  const empty = () => {};
  value = await load();
  await empty().then(() => consume(value));
}
export function named() {
  const empty = () => {};
  return empty().then(consume);
}
export function direct() { return (() => {})().value; }
export function asynchronous() { return (async () => {})().then(consume); }
export function argument() { return ((unused) => {})(effect()).then(consume); }

```
