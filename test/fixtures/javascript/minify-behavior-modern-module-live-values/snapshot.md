## tokenizes: tokens

```
export[0,6] name[7,10] name[11,16] =[17,18] num[19,20] ;[20,21] export[22,28] {[29,30] name[31,36] name[37,39] name[40,45] }[46,47] ;[47,48] export[49,55] const[56,61] name[62,66] =[67,68] ([69,70] )[70,71] =>[72,74] name[75,80] ;[80,81] const[82,87] name[88,94] =[95,96] [[97,98] ][98,99] ;[99,100] const[101,106] name[107,113] =[114,115] name[116,120] ([120,121] )[121,122] ;[122,123] name[124,129] name[130,137] .[137,138] name[138,145] ([145,146] )[146,147] ;[147,148] name[149,154] =[155,156] num[157,158] ;[158,159] name[160,166] .[166,167] name[167,171] ([171,172] name[172,176] ([176,177] )[177,178] )[178,179] ;[179,180] const[181,186] name[187,193] =[194,195] name[196,201] ([202,203] name[203,208] ([209,210] )[210,211] =>[212,214] {[215,216] try[218,221] {[222,223] return[224,230] name[231,236] ++/--[236,238] ;[238,239] }[240,241] finally[243,250] {[251,252] name[253,259] .[259,260] name[260,264] ([264,265] name[265,269] ([269,270] )[270,271] )[271,272] ;[272,273] }[274,275] }[276,277] )[277,278] ([278,279] )[279,280] ;[280,281] name[282,289] .[289,290] name[290,293] ([293,294] name[294,300] ,[300,301] name[302,308] ,[308,309] name[310,315] ,[315,316] name[317,323] .[323,324] name[324,328] ([328,329] string[329,332|330,331]="|" )[332,333] )[333,334] ;[334,335] end=336
```

## parses: tree

```
Program[0,336] sourceType="module"
  body[0]: ExportNamedDeclaration[0,21]
    declaration: VariableDeclaration[7,21] kind="let"
      declarations: VariableDeclarator[11,20]
        id: Identifier[11,16] name="value"
        init: Literal[19,20] value=1 raw="1"
  body[1]: ExportNamedDeclaration[22,48]
    specifiers: ExportSpecifier[31,45]
      local: Identifier[31,36] name="value"
      exported: Identifier[40,45] name="alias"
  body[2]: ExportNamedDeclaration[49,81]
    declaration: VariableDeclaration[56,81] kind="const"
      declarations: VariableDeclarator[62,80]
        id: Identifier[62,66] name="read"
        init: ArrowFunctionExpression[69,80] expression
          body: Identifier[75,80] name="value"
  body[3]: VariableDeclaration[82,100] kind="const"
    declarations: VariableDeclarator[88,99]
      id: Identifier[88,94] name="events"
      init: ArrayExpression[97,99]
  body[4]: VariableDeclaration[101,123] kind="const"
    declarations: VariableDeclarator[107,122]
      id: Identifier[107,113] name="before"
      init: CallExpression[116,122]
        callee: Identifier[116,120] name="read"
  body[5]: ExpressionStatement[124,148]
    expression: AwaitExpression[124,147]
      argument: CallExpression[130,147]
        callee: MemberExpression[130,145]
          object: Identifier[130,137] name="Promise"
          property: Identifier[138,145] name="resolve"
  body[6]: ExpressionStatement[149,159]
    expression: AssignmentExpression[149,158] operator="="
      left: Identifier[149,154] name="value"
      right: Literal[157,158] value=2 raw="2"
  body[7]: ExpressionStatement[160,180]
    expression: CallExpression[160,179]
      callee: MemberExpression[160,171]
        object: Identifier[160,166] name="events"
        property: Identifier[167,171] name="push"
      arguments: CallExpression[172,178]
        callee: Identifier[172,176] name="read"
  body[8]: VariableDeclaration[181,281] kind="const"
    declarations: VariableDeclarator[187,280]
      id: Identifier[187,193] name="result"
      init: AwaitExpression[196,280]
        argument: CallExpression[202,280]
          callee: ArrowFunctionExpression[203,277] async
            body: BlockStatement[215,277]
              body: TryStatement[218,275]
                block: BlockStatement[222,241]
                  body: ReturnStatement[224,239]
                    argument: UpdateExpression[231,238] operator="++"
                      argument: Identifier[231,236] name="value"
                finalizer: BlockStatement[251,275]
                  body: ExpressionStatement[253,273]
                    expression: CallExpression[253,272]
                      callee: MemberExpression[253,264]
                        object: Identifier[253,259] name="events"
                        property: Identifier[260,264] name="push"
                      arguments: CallExpression[265,271]
                        callee: Identifier[265,269] name="read"
  body[9]: ExpressionStatement[282,335]
    expression: CallExpression[282,334]
      callee: MemberExpression[282,293]
        object: Identifier[282,289] name="console"
        property: Identifier[290,293] name="log"
      arguments[0]: Identifier[294,300] name="before"
      arguments[1]: Identifier[302,308] name="result"
      arguments[2]: Identifier[310,315] name="value"
      arguments[3]: CallExpression[317,333]
        callee: MemberExpression[317,328]
          object: Identifier[317,323] name="events"
          property: Identifier[324,328] name="join"
        arguments: Literal[329,332] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
export let value = 1;
export { value as alias };
export const read = () => value;
const events = [];
const before = read();
await Promise.resolve();
value = 2;
events.push(read());
const result =
  await (
    async () => {
      try {
        return value++;
      } finally {
        events.push(read());
      }
    }
  )();
console.log(before, result, value, events.join("|"));
```

## prints {"mode":"minify"}: code

```
export let value=1;export{value as alias};export const read=()=>value;const events=[];const before=read();await Promise.resolve();value=2;events.push(read());const result=await(async()=>{try{return value++}finally{events.push(read())}})();console.log(before,result,value,events.join("|"));
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":true}: code

```
export let value=1;export{value as alias};export const read=()=>value;const events=[];const before=read();await Promise.resolve();value=2;events.push(read());const result=await(async()=>{try{return value++}finally{events.push(read())}})();console.log(before,result,value,events.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":true}: code

```
export let value=1;export{value as alias};export const read=()=>value;let events=[],before=read();await Promise.resolve(),value=2,events.push(read());let result=await(async()=>{try{return value++}finally{events.push(read())}})();console.log(before,result,value,events.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":true}: code

```
export let value=1;export{value as alias};export const read=()=>value;let e=[],a=read();await Promise.resolve(),value=2,e.push(read());let s=await(async()=>{try{return value++}finally{e.push(read())}})();console.log(a,s,value,e.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":true}: code

```
export let value=1;export{value as alias};export const read=()=>value;let events=[],before=read();await Promise.resolve(),value=2,events.push(read());let result=await(async()=>{try{return value++}finally{events.push(read())}})();console.log(before,result,value,events.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":true}: code

```
export let value=1
export{value as alias}
export const read=()=>value
let a=[],e=read()
await Promise.resolve()
value=2
a.push(read())
let l=await(async()=>{try{return value++}finally{a.push(read())}})()
console.log(e,l,value,a.join("|"))

```

## prints {"mode":"copy"}: code

```
export let value = 1;
export { value as alias };
export const read = () => value;
const events = [];
const before = read();
await Promise.resolve();
value = 2;
events.push(read());
const result = await (async () => {
	try { return value++; }
	finally { events.push(read()); }
})();
console.log(before, result, value, events.join("|"));

```
