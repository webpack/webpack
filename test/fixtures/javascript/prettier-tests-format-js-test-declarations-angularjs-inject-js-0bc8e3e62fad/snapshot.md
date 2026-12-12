## tokenizes: tokens

```
name[0,10] ([10,11] name[11,17] ([17,18] ([18,19] name[19,30] ,[30,31] name[32,43] )[43,44] =>[45,47] {[48,49] comment[52,59|54,59|52,54]// }[60,61] )[61,62] )[62,63] ;[63,64] name[66,74] ([74,75] name[75,81] ([81,82] ([82,83] name[83,94] ,[94,95] name[96,107] )[107,108] =>[109,111] {[112,113] name[116,123] .[123,124] name[124,127] ([127,128] string[128,135|129,134]="Hello" )[135,136] ;[136,137] }[138,139] )[139,140] )[140,141] ;[141,142] name[144,146] ([146,147] string[147,170|148,169]="should create the app" ,[170,171] name[172,178] ([178,179] ([179,180] name[180,191] ,[191,192] name[193,204] )[204,205] =>[206,208] {[209,210] comment[213,219|215,219|213,215]// }[220,221] )[221,222] )[222,223] ;[223,224] name[226,228] ([228,229] string[229,322|230,321]="does something really long and complicated so I have to write a very long name for the test" ,[322,323] name[324,330] ([330,331] ([331,332] )[332,333] =>[334,336] {[337,338] comment[341,348|343,348|341,343]// }[349,350] )[350,351] )[351,352] ;[352,353] name[355,357] ([357,358] string[358,451|359,450]="does something really long and complicated so I have to write a very long name for the test" ,[451,452] name[453,459] ([459,460] ([460,461] name[461,480] ,[480,481] name[482,501] )[501,502] =>[503,505] {[506,507] comment[510,517|512,517|510,512]// }[518,519] )[519,520] )[520,521] ;[521,522] comment[524,709|526,707|524,526]/* function[710,718] name[719,720] ([720,721] )[721,722] {[723,724] name[725,731] ([731,732] ([732,733] )[733,734] =>[735,737] {[738,739] }[739,740] )[740,741] }[742,743] end=744
```

## parses: tree

```
Program[0,744] sourceType="module"
  body[0]: ExpressionStatement[0,64]
    expression: CallExpression[0,63]
      callee: Identifier[0,10] name="beforeEach"
      arguments: CallExpression[11,62]
        callee: Identifier[11,17] name="inject"
        arguments: ArrowFunctionExpression[18,61]
          params[0]: Identifier[19,30] name="$fooService"
          params[1]: Identifier[32,43] name="$barService"
          body: BlockStatement[48,61]
  body[1]: ExpressionStatement[66,142]
    expression: CallExpression[66,141]
      callee: Identifier[66,74] name="afterAll"
      arguments: CallExpression[75,140]
        callee: Identifier[75,81] name="inject"
        arguments: ArrowFunctionExpression[82,139]
          params[0]: Identifier[83,94] name="$fooService"
          params[1]: Identifier[96,107] name="$barService"
          body: BlockStatement[112,139]
            body: ExpressionStatement[116,137]
              expression: CallExpression[116,136]
                callee: MemberExpression[116,127]
                  object: Identifier[116,123] name="console"
                  property: Identifier[124,127] name="log"
                arguments: Literal[128,135] value="Hello" raw="'Hello'"
  body[2]: ExpressionStatement[144,224]
    expression: CallExpression[144,223]
      callee: Identifier[144,146] name="it"
      arguments[0]: Literal[147,170] value="should create the app" raw="'should create the app'"
      arguments[1]: CallExpression[172,222]
        callee: Identifier[172,178] name="inject"
        arguments: ArrowFunctionExpression[179,221]
          params[0]: Identifier[180,191] name="$fooService"
          params[1]: Identifier[193,204] name="$barService"
          body: BlockStatement[209,221]
  body[3]: ExpressionStatement[226,353]
    expression: CallExpression[226,352]
      callee: Identifier[226,228] name="it"
      arguments[0]: Literal[229,322] value="does something really long and complicated so I have to write a very long name for the test" raw="\"does something really long and complicated so I have to write a very long name for the test\""
      arguments[1]: CallExpression[324,351]
        callee: Identifier[324,330] name="inject"
        arguments: ArrowFunctionExpression[331,350]
          body: BlockStatement[337,350]
  body[4]: ExpressionStatement[355,522]
    expression: CallExpression[355,521]
      callee: Identifier[355,357] name="it"
      arguments[0]: Literal[358,451] value="does something really long and complicated so I have to write a very long name for the test" raw="\"does something really long and complicated so I have to write a very long name for the test\""
      arguments[1]: CallExpression[453,520]
        callee: Identifier[453,459] name="inject"
        arguments: ArrowFunctionExpression[460,519]
          params[0]: Identifier[461,480] name="$fooServiceLongName"
          params[1]: Identifier[482,501] name="$barServiceLongName"
          body: BlockStatement[506,519]
  body[5]: FunctionDeclaration[710,743]
    id: Identifier[719,720] name="x"
    body: BlockStatement[723,743]
      body: ExpressionStatement[725,741]
        expression: CallExpression[725,741]
          callee: Identifier[725,731] name="inject"
          arguments: ArrowFunctionExpression[732,740]
            body: BlockStatement[738,740]
```

## prints {"mode":"beautify"}: code

```
beforeEach(inject(($fooService, $barService) => {}));
afterAll(
  inject(
    ($fooService, $barService) => {
      console.log("Hello");
    }
  )
);
it("should create the app", inject(($fooService, $barService) => {}));
it(
  "does something really long and complicated so I have to write a very long name for the test",
  inject(() => {})
);
it(
  "does something really long and complicated so I have to write a very long name for the test",
  inject(($fooServiceLongName, $barServiceLongName) => {})
);
function x() {
  inject(() => {});
}
```

## prints {"mode":"minify"}: code

```
beforeEach(inject(($fooService,$barService)=>{}));afterAll(inject(($fooService,$barService)=>{console.log("Hello")}));it("should create the app",inject(($fooService,$barService)=>{}));it("does something really long and complicated so I have to write a very long name for the test",inject(()=>{}));it("does something really long and complicated so I have to write a very long name for the test",inject(($fooServiceLongName,$barServiceLongName)=>{}));function x(){inject(()=>{})}
```

## prints {"mode":"copy"}: code

```
beforeEach(inject(($fooService, $barService) => {
  // code
}));

afterAll(inject(($fooService, $barService) => {
  console.log('Hello');
}));

it('should create the app', inject(($fooService, $barService) => {
  //code
}));

it("does something really long and complicated so I have to write a very long name for the test", inject(() => {
  // code
}));

it("does something really long and complicated so I have to write a very long name for the test", inject(($fooServiceLongName, $barServiceLongName) => {
  // code
}));

/*
* isTestCall(parent) should only be called when parent exists
* and parent.type is CallExpression. This test makes sure that
* no errors are thrown when calling isTestCall(parent)
*/
function x() { inject(() => {}) }

```
