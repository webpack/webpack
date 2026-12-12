## tokenizes: tokens

```
name[0,10] ([10,11] name[11,20] ([20,21] ([21,22] )[22,23] =>[24,26] {[27,28] comment[31,38|33,38|31,33]// }[39,40] )[40,41] )[41,42] ;[42,43] name[45,53] ([53,54] name[54,63] ([63,64] ([64,65] )[65,66] =>[67,69] {[70,71] name[74,81] .[81,82] name[82,85] ([85,86] string[86,93|87,92]="Hello" )[93,94] ;[94,95] }[96,97] )[97,98] )[98,99] ;[99,100] name[102,104] ([104,105] string[105,128|106,127]="should create the app" ,[128,129] name[130,139] ([139,140] ([140,141] )[141,142] =>[143,145] {[146,147] comment[150,156|152,156|150,152]// }[157,158] )[158,159] )[159,160] ;[160,161] name[163,165] ([165,166] string[166,259|167,258]="does something really long and complicated so I have to write a very long name for the test" ,[259,260] name[261,270] ([270,271] ([271,272] )[272,273] =>[274,276] {[277,278] comment[281,288|283,288|281,283]// }[289,290] )[290,291] )[291,292] ;[292,293] name[295,297] ([297,298] string[298,391|299,390]="does something really long and complicated so I have to write a very long name for the test" ,[391,392] name[393,402] ([402,403] ([403,404] )[404,405] =>[406,408] new[409,412] name[413,493] )[493,494] )[494,495] ;[495,496] comment[498,683|500,681|498,500]/* function[684,692] name[693,694] ([694,695] )[695,696] {[697,698] name[699,708] ([708,709] ([709,710] )[710,711] =>[712,714] {[715,716] }[716,717] )[717,718] }[719,720] end=721
```

## parses: tree

```
Program[0,721] sourceType="module"
  body[0]: ExpressionStatement[0,43]
    expression: CallExpression[0,42]
      callee: Identifier[0,10] name="beforeEach"
      arguments: CallExpression[11,41]
        callee: Identifier[11,20] name="fakeAsync"
        arguments: ArrowFunctionExpression[21,40]
          body: BlockStatement[27,40]
  body[1]: ExpressionStatement[45,100]
    expression: CallExpression[45,99]
      callee: Identifier[45,53] name="afterAll"
      arguments: CallExpression[54,98]
        callee: Identifier[54,63] name="fakeAsync"
        arguments: ArrowFunctionExpression[64,97]
          body: BlockStatement[70,97]
            body: ExpressionStatement[74,95]
              expression: CallExpression[74,94]
                callee: MemberExpression[74,85]
                  object: Identifier[74,81] name="console"
                  property: Identifier[82,85] name="log"
                arguments: Literal[86,93] value="Hello" raw="'Hello'"
  body[2]: ExpressionStatement[102,161]
    expression: CallExpression[102,160]
      callee: Identifier[102,104] name="it"
      arguments[0]: Literal[105,128] value="should create the app" raw="'should create the app'"
      arguments[1]: CallExpression[130,159]
        callee: Identifier[130,139] name="fakeAsync"
        arguments: ArrowFunctionExpression[140,158]
          body: BlockStatement[146,158]
  body[3]: ExpressionStatement[163,293]
    expression: CallExpression[163,292]
      callee: Identifier[163,165] name="it"
      arguments[0]: Literal[166,259] value="does something really long and complicated so I have to write a very long name for the test" raw="\"does something really long and complicated so I have to write a very long name for the test\""
      arguments[1]: CallExpression[261,291]
        callee: Identifier[261,270] name="fakeAsync"
        arguments: ArrowFunctionExpression[271,290]
          body: BlockStatement[277,290]
  body[4]: ExpressionStatement[295,496]
    expression: CallExpression[295,495]
      callee: Identifier[295,297] name="it"
      arguments[0]: Literal[298,391] value="does something really long and complicated so I have to write a very long name for the test" raw="\"does something really long and complicated so I have to write a very long name for the test\""
      arguments[1]: CallExpression[393,494]
        callee: Identifier[393,402] name="fakeAsync"
        arguments: ArrowFunctionExpression[403,493] expression
          body: NewExpression[409,493]
            callee: Identifier[413,493] name="SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS"
  body[5]: FunctionDeclaration[684,720]
    id: Identifier[693,694] name="x"
    body: BlockStatement[697,720]
      body: ExpressionStatement[699,718]
        expression: CallExpression[699,718]
          callee: Identifier[699,708] name="fakeAsync"
          arguments: ArrowFunctionExpression[709,717]
            body: BlockStatement[715,717]
```

## prints {"mode":"beautify"}: code

```
beforeEach(fakeAsync(() => {}));
afterAll(
  fakeAsync(
    () => {
      console.log("Hello");
    }
  )
);
it("should create the app", fakeAsync(() => {}));
it(
  "does something really long and complicated so I have to write a very long name for the test",
  fakeAsync(() => {})
);
it(
  "does something really long and complicated so I have to write a very long name for the test",
  fakeAsync(
    () => new SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS
  )
);
function x() {
  fakeAsync(() => {});
}
```

## prints {"mode":"minify"}: code

```
beforeEach(fakeAsync(()=>{}));afterAll(fakeAsync(()=>{console.log("Hello")}));it("should create the app",fakeAsync(()=>{}));it("does something really long and complicated so I have to write a very long name for the test",fakeAsync(()=>{}));it("does something really long and complicated so I have to write a very long name for the test",fakeAsync(()=>new SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS));function x(){fakeAsync(()=>{})}
```

## prints {"mode":"copy"}: code

```
beforeEach(fakeAsync(() => {
  // code
}));

afterAll(fakeAsync(() => {
  console.log('Hello');
}));

it('should create the app', fakeAsync(() => {
  //code
}));

it("does something really long and complicated so I have to write a very long name for the test", fakeAsync(() => {
  // code
}));

it("does something really long and complicated so I have to write a very long name for the test", fakeAsync(() => new SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS));

/*
* isTestCall(parent) should only be called when parent exists
* and parent.type is CallExpression. This test makes sure that
* no errors are thrown when calling isTestCall(parent)
*/
function x() { fakeAsync(() => {}) }

```
