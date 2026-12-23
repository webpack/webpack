## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] [[15,16] ][16,17] ;[17,18] ([19,20] name[20,25] ([26,27] )[27,28] =>[29,31] name[32,37] {[38,39] name[40,44] ([44,45] name[45,52] )[52,53] {[54,55] name[56,62] .[62,63] name[63,67] ([67,68] string[68,78|69,77]="thenable" )[78,79] ;[79,80] name[81,88] ([88,89] num[89,90] )[90,91] ;[91,92] }[93,94] }[95,96] )[96,97] ([97,98] )[98,99] .[99,100] name[100,104] ([104,105] name[105,110] =>[111,113] name[114,120] .[120,121] name[121,125] ([125,126] name[126,131] )[131,132] )[132,133] ;[133,134] ([135,136] name[136,141] ([142,143] )[143,144] =>[145,147] {[148,149] throw[150,155] name[156,161] ([161,162] string[162,170|163,169]="reject" )[170,171] ;[171,172] }[173,174] )[174,175] ([175,176] )[176,177] .[177,178] catch[178,183] ([183,184] name[184,189] =>[190,192] name[193,199] .[199,200] name[200,204] ([204,205] name[205,210] .[210,211] name[211,218] )[218,219] )[219,220] ;[220,221] ([222,223] name[223,228] ([229,230] name[230,235] =[236,237] name[238,244] .[244,245] name[245,249] ([249,250] string[250,259|251,258]="default" )[259,260] )[260,261] =>[262,264] name[265,270] num[271,272] )[272,273] ([273,274] )[274,275] ;[275,276] ([277,278] name[278,283] ([284,285] )[285,286] =>[287,289] name[290,295] name[296,303] .[303,304] name[304,307] ([307,308] string[308,314|309,313]="call" )[314,315] )[315,316] ([316,317] )[317,318] ;[318,319] ([320,321] name[321,326] ([327,328] )[328,329] =>[330,332] num[333,335] )[335,336] ([336,337] )[337,338] .[338,339] name[339,343] ([343,344] name[344,349] =>[350,352] name[353,359] .[359,360] name[360,364] ([364,365] name[365,370] )[370,371] )[371,372] ;[372,373] name[374,381] .[381,382] name[382,389] ([389,390] )[390,391] .[391,392] name[392,396] ([396,397] ([397,398] )[398,399] =>[400,402] name[403,410] .[410,411] name[411,418] ([418,419] )[419,420] )[420,421] .[421,422] name[422,426] ([426,427] ([427,428] )[428,429] =>[430,432] name[433,440] .[440,441] name[441,444] ([444,445] name[445,451] .[451,452] name[452,456] ([456,457] string[457,460|458,459]="," )[460,461] )[461,462] )[462,463] ;[463,464] end=465
```

## parses: tree

```
Program[0,465] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="const"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,12] name="events"
      init: ArrayExpression[15,17]
  body[1]: ExpressionStatement[19,134]
    expression: CallExpression[19,133]
      callee: MemberExpression[19,104]
        object: CallExpression[19,99]
          callee: ArrowFunctionExpression[20,96] expression async
            body: AwaitExpression[32,96]
              argument: ObjectExpression[38,96]
                properties: Property[40,94] method kind="init"
                  key: Identifier[40,44] name="then"
                  value: FunctionExpression[44,94]
                    params: Identifier[45,52] name="resolve"
                    body: BlockStatement[54,94]
                      body[0]: ExpressionStatement[56,80]
                        expression: CallExpression[56,79]
                          callee: MemberExpression[56,67]
                            object: Identifier[56,62] name="events"
                            property: Identifier[63,67] name="push"
                          arguments: Literal[68,78] value="thenable" raw="\"thenable\""
                      body[1]: ExpressionStatement[81,92]
                        expression: CallExpression[81,91]
                          callee: Identifier[81,88] name="resolve"
                          arguments: Literal[89,90] value=1 raw="1"
        property: Identifier[100,104] name="then"
      arguments: ArrowFunctionExpression[105,132] expression
        params: Identifier[105,110] name="value"
        body: CallExpression[114,132]
          callee: MemberExpression[114,125]
            object: Identifier[114,120] name="events"
            property: Identifier[121,125] name="push"
          arguments: Identifier[126,131] name="value"
  body[2]: ExpressionStatement[135,221]
    expression: CallExpression[135,220]
      callee: MemberExpression[135,183]
        object: CallExpression[135,177]
          callee: ArrowFunctionExpression[136,174] async
            body: BlockStatement[148,174]
              body: ThrowStatement[150,172]
                argument: CallExpression[156,171]
                  callee: Identifier[156,161] name="Error"
                  arguments: Literal[162,170] value="reject" raw="\"reject\""
        property: Identifier[178,183] name="catch"
      arguments: ArrowFunctionExpression[184,219] expression
        params: Identifier[184,189] name="error"
        body: CallExpression[193,219]
          callee: MemberExpression[193,204]
            object: Identifier[193,199] name="events"
            property: Identifier[200,204] name="push"
          arguments: MemberExpression[205,218]
            object: Identifier[205,210] name="error"
            property: Identifier[211,218] name="message"
  body[3]: ExpressionStatement[222,276]
    expression: CallExpression[222,275]
      callee: ArrowFunctionExpression[223,272] expression async
        params: AssignmentPattern[230,260]
          left: Identifier[230,235] name="value"
          right: CallExpression[238,260]
            callee: MemberExpression[238,249]
              object: Identifier[238,244] name="events"
              property: Identifier[245,249] name="push"
            arguments: Literal[250,259] value="default" raw="\"default\""
        body: AwaitExpression[265,272]
          argument: Literal[271,272] value=1 raw="1"
  body[4]: ExpressionStatement[277,319]
    expression: CallExpression[277,318]
      callee: ArrowFunctionExpression[278,315] expression async
        body: AwaitExpression[290,315]
          argument: CallExpression[296,315]
            callee: MemberExpression[296,307]
              object: Identifier[296,303] name="console"
              property: Identifier[304,307] name="log"
            arguments: Literal[308,314] value="call" raw="\"call\""
  body[5]: ExpressionStatement[320,373]
    expression: CallExpression[320,372]
      callee: MemberExpression[320,343]
        object: CallExpression[320,338]
          callee: ArrowFunctionExpression[321,335] expression async
            body: Literal[333,335] value=42 raw="42"
        property: Identifier[339,343] name="then"
      arguments: ArrowFunctionExpression[344,371] expression
        params: Identifier[344,349] name="value"
        body: CallExpression[353,371]
          callee: MemberExpression[353,364]
            object: Identifier[353,359] name="events"
            property: Identifier[360,364] name="push"
          arguments: Identifier[365,370] name="value"
  body[6]: ExpressionStatement[374,464]
    expression: CallExpression[374,463]
      callee: MemberExpression[374,426]
        object: CallExpression[374,421]
          callee: MemberExpression[374,396]
            object: CallExpression[374,391]
              callee: MemberExpression[374,389]
                object: Identifier[374,381] name="Promise"
                property: Identifier[382,389] name="resolve"
            property: Identifier[392,396] name="then"
          arguments: ArrowFunctionExpression[397,420] expression
            body: CallExpression[403,420]
              callee: MemberExpression[403,418]
                object: Identifier[403,410] name="Promise"
                property: Identifier[411,418] name="resolve"
        property: Identifier[422,426] name="then"
      arguments: ArrowFunctionExpression[427,462] expression
        body: CallExpression[433,462]
          callee: MemberExpression[433,444]
            object: Identifier[433,440] name="console"
            property: Identifier[441,444] name="log"
          arguments: CallExpression[445,461]
            callee: MemberExpression[445,456]
              object: Identifier[445,451] name="events"
              property: Identifier[452,456] name="join"
            arguments: Literal[457,460] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
const events = [];
(
  async () => await {
    then(resolve) {
      events.push("thenable");
      resolve(1);
    },
  }
)()
  .then((value) => events.push(value));
(
  async () => {
    throw Error("reject");
  }
)()
  .catch((error) => events.push(error.message));
(async (value = events.push("default")) => await 1)();
(async () => await console.log("call"))();
(async () => 42)().then((value) => events.push(value));
Promise.resolve().then(() => Promise.resolve()).then(
  () => console.log(events.join(","))
);
```

## prints {"mode":"minify"}: code

```
const events=[];(async()=>await{then(resolve){events.push("thenable");resolve(1)}})().then(value=>events.push(value));(async()=>{throw Error("reject")})().catch(error=>events.push(error.message));(async(value=events.push("default"))=>await 1)();(async()=>await console.log("call"))();(async()=>42)().then(value=>events.push(value));Promise.resolve().then(()=>Promise.resolve()).then(()=>console.log(events.join(",")));
```

## prints {"compress":{"defaults":false,"inline":true,"reduce_vars":true,"unused":true,"toplevel":true},"mangle":false,"mode":"minify"}: code

```
let events=[];(async()=>await{then(resolve){events.push("thenable");resolve(1)}})().then(value=>events.push(value));(async()=>{throw Error("reject")})().catch(error=>events.push(error.message));(async(value=events.push("default"))=>await 1)();(async()=>await console.log("call"))();(async()=>42)().then(value=>events.push(value));Promise.resolve().then(()=>Promise.resolve()).then(()=>console.log(events.join(",")));
```

## prints {"mode":"copy"}: code

```
const events = [];
(async () => await { then(resolve) { events.push("thenable"); resolve(1); } })().then(value => events.push(value));
(async () => { throw Error("reject"); })().catch(error => events.push(error.message));
(async (value = events.push("default")) => await 1)();
(async () => await console.log("call"))();
(async () => 42)().then(value => events.push(value));
Promise.resolve().then(() => Promise.resolve()).then(() => console.log(events.join(",")));

```

## prints {"mode":"minify","compress":{"ecma":2020},"mangle":true,"ecma":2020}: code

```
const events=[];(async()=>await{then(e){events.push(`thenable`),e(1)}})().then(e=>events.push(e)),(async()=>{throw Error(`reject`)})().catch(e=>events.push(e.message)),(async(e=events.push(`default`))=>await 1)(),(async()=>await console.log(`call`))(),(async()=>42)().then(e=>events.push(e)),Promise.resolve().then(()=>Promise.resolve()).then(()=>console.log(events.join(`,`)));
```
