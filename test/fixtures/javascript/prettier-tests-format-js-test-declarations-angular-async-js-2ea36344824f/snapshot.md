## tokenizes: tokens

```
name[0,10] ([10,11] name[11,16] ([16,17] ([17,18] )[18,19] =>[20,22] {[23,24] comment[27,34|29,34|27,29]// }[35,36] )[36,37] )[37,38] ;[38,39] name[41,51] ([51,52] name[52,56] =>[57,59] name[62,65] ([65,66] )[66,67] .[72,73] name[73,76] ([76,77] )[77,78] .[83,84] name[84,87] ([87,88] )[88,89] ,[89,90] )[91,92] ;[92,93] name[95,103] ([103,104] name[104,109] ([109,110] ([110,111] )[111,112] =>[113,115] {[116,117] name[120,127] .[127,128] name[128,131] ([131,132] string[132,139|133,138]="Hello" )[139,140] ;[140,141] }[142,143] )[143,144] )[144,145] ;[145,146] name[148,156] ([156,157] name[157,161] =>[162,164] name[167,170] ([170,171] )[171,172] .[177,178] name[178,181] ([181,182] )[182,183] .[188,189] name[189,192] ([192,193] )[193,194] ,[194,195] )[196,197] ;[197,198] name[200,202] ([202,203] string[203,226|204,225]="should create the app" ,[226,227] name[228,233] ([233,234] ([234,235] )[235,236] =>[237,239] {[240,241] comment[244,250|246,250|244,246]// }[251,252] )[252,253] )[253,254] ;[254,255] name[257,259] ([259,260] string[260,353|261,352]="does something really long and complicated so I have to write a very long name for the test" ,[353,354] name[355,360] ([360,361] ([361,362] )[362,363] =>[364,366] {[367,368] comment[371,378|373,378|371,373]// }[379,380] )[380,381] )[381,382] ;[382,383] comment[385,570|387,568|385,387]/* function[571,579] name[580,581] ([581,582] )[582,583] {[584,585] name[586,591] ([591,592] ([592,593] )[593,594] =>[595,597] {[598,599] }[599,600] )[600,601] }[602,603] end=604
```

## parses: tree

```
Program[0,604] sourceType="module"
  body[0]: ExpressionStatement[0,39]
    expression: CallExpression[0,38]
      callee: Identifier[0,10] name="beforeEach"
      arguments: CallExpression[11,37]
        callee: Identifier[11,16] name="async"
        arguments: ArrowFunctionExpression[17,36]
          body: BlockStatement[23,36]
  body[1]: ExpressionStatement[41,93]
    expression: CallExpression[41,92]
      callee: Identifier[41,51] name="beforeEach"
      arguments: ArrowFunctionExpression[52,89] expression
        params: Identifier[52,56] name="done"
        body: CallExpression[62,89]
          callee: MemberExpression[62,87]
            object: CallExpression[62,78]
              callee: MemberExpression[62,76]
                object: CallExpression[62,67]
                  callee: Identifier[62,65] name="foo"
                property: Identifier[73,76] name="bar"
            property: Identifier[84,87] name="bar"
  body[2]: ExpressionStatement[95,146]
    expression: CallExpression[95,145]
      callee: Identifier[95,103] name="afterAll"
      arguments: CallExpression[104,144]
        callee: Identifier[104,109] name="async"
        arguments: ArrowFunctionExpression[110,143]
          body: BlockStatement[116,143]
            body: ExpressionStatement[120,141]
              expression: CallExpression[120,140]
                callee: MemberExpression[120,131]
                  object: Identifier[120,127] name="console"
                  property: Identifier[128,131] name="log"
                arguments: Literal[132,139] value="Hello" raw="'Hello'"
  body[3]: ExpressionStatement[148,198]
    expression: CallExpression[148,197]
      callee: Identifier[148,156] name="afterAll"
      arguments: ArrowFunctionExpression[157,194] expression
        params: Identifier[157,161] name="done"
        body: CallExpression[167,194]
          callee: MemberExpression[167,192]
            object: CallExpression[167,183]
              callee: MemberExpression[167,181]
                object: CallExpression[167,172]
                  callee: Identifier[167,170] name="foo"
                property: Identifier[178,181] name="bar"
            property: Identifier[189,192] name="bar"
  body[4]: ExpressionStatement[200,255]
    expression: CallExpression[200,254]
      callee: Identifier[200,202] name="it"
      arguments[0]: Literal[203,226] value="should create the app" raw="'should create the app'"
      arguments[1]: CallExpression[228,253]
        callee: Identifier[228,233] name="async"
        arguments: ArrowFunctionExpression[234,252]
          body: BlockStatement[240,252]
  body[5]: ExpressionStatement[257,383]
    expression: CallExpression[257,382]
      callee: Identifier[257,259] name="it"
      arguments[0]: Literal[260,353] value="does something really long and complicated so I have to write a very long name for the test" raw="\"does something really long and complicated so I have to write a very long name for the test\""
      arguments[1]: CallExpression[355,381]
        callee: Identifier[355,360] name="async"
        arguments: ArrowFunctionExpression[361,380]
          body: BlockStatement[367,380]
  body[6]: FunctionDeclaration[571,603]
    id: Identifier[580,581] name="x"
    body: BlockStatement[584,603]
      body: ExpressionStatement[586,601]
        expression: CallExpression[586,601]
          callee: Identifier[586,591] name="async"
          arguments: ArrowFunctionExpression[592,600]
            body: BlockStatement[598,600]
```

## prints {"mode":"beautify"}: code

```
beforeEach(async(() => {}));
beforeEach(done => foo().bar().bar());
afterAll(
  async(
    () => {
      console.log("Hello");
    }
  )
);
afterAll(done => foo().bar().bar());
it("should create the app", async(() => {}));
it(
  "does something really long and complicated so I have to write a very long name for the test",
  async(() => {})
);
function x() {
  async(() => {});
}
```

## prints {"mode":"minify"}: code

```
beforeEach(async(()=>{}));beforeEach(done=>foo().bar().bar());afterAll(async(()=>{console.log("Hello")}));afterAll(done=>foo().bar().bar());it("should create the app",async(()=>{}));it("does something really long and complicated so I have to write a very long name for the test",async(()=>{}));function x(){async(()=>{})}
```

## prints {"mode":"copy"}: code

```
beforeEach(async(() => {
  // code
}));

beforeEach(done =>
  foo()
    .bar()
    .bar(),
);

afterAll(async(() => {
  console.log('Hello');
}));

afterAll(done =>
  foo()
    .bar()
    .bar(),
);

it('should create the app', async(() => {
  //code
}));

it("does something really long and complicated so I have to write a very long name for the test", async(() => {
  // code
}));

/*
* isTestCall(parent) should only be called when parent exists
* and parent.type is CallExpression. This test makes sure that
* no errors are thrown when calling isTestCall(parent)
*/
function x() { async(() => {}) }

```
