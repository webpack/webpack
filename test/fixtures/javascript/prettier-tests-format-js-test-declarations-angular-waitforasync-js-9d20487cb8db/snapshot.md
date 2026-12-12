## tokenizes: tokens

```
name[0,10] ([10,11] name[11,23] ([23,24] ([24,25] )[25,26] =>[27,29] {[30,31] comment[34,41|36,41|34,36]// }[42,43] )[43,44] )[44,45] ;[45,46] name[48,56] ([56,57] name[57,69] ([69,70] ([70,71] )[71,72] =>[73,75] {[76,77] name[80,87] .[87,88] name[88,91] ([91,92] string[92,99|93,98]="Hello" )[99,100] ;[100,101] }[102,103] )[103,104] )[104,105] ;[105,106] name[108,110] ([110,111] string[111,134|112,133]="should create the app" ,[134,135] name[136,148] ([148,149] ([149,150] )[150,151] =>[152,154] {[155,156] comment[159,165|161,165|159,161]// }[166,167] )[167,168] )[168,169] ;[169,170] name[172,174] ([174,175] string[175,268|176,267]="does something really long and complicated so I have to write a very long name for the test" ,[268,269] name[270,282] ([282,283] ([283,284] )[284,285] =>[286,288] {[289,290] comment[293,300|295,300|293,295]// }[301,302] )[302,303] )[303,304] ;[304,305] name[307,309] ([309,310] string[310,403|311,402]="does something really long and complicated so I have to write a very long name for the test" ,[403,404] name[405,417] ([417,418] ([418,419] )[419,420] =>[421,423] new[424,427] name[428,508] )[508,509] )[509,510] ;[510,511] comment[513,698|515,696|513,515]/* function[699,707] name[708,709] ([709,710] )[710,711] {[712,713] name[714,726] ([726,727] ([727,728] )[728,729] =>[730,732] {[733,734] }[734,735] )[735,736] }[737,738] end=739
```

## parses: tree

```
Program[0,739] sourceType="module"
  body[0]: ExpressionStatement[0,46]
    expression: CallExpression[0,45]
      callee: Identifier[0,10] name="beforeEach"
      arguments: CallExpression[11,44]
        callee: Identifier[11,23] name="waitForAsync"
        arguments: ArrowFunctionExpression[24,43]
          body: BlockStatement[30,43]
  body[1]: ExpressionStatement[48,106]
    expression: CallExpression[48,105]
      callee: Identifier[48,56] name="afterAll"
      arguments: CallExpression[57,104]
        callee: Identifier[57,69] name="waitForAsync"
        arguments: ArrowFunctionExpression[70,103]
          body: BlockStatement[76,103]
            body: ExpressionStatement[80,101]
              expression: CallExpression[80,100]
                callee: MemberExpression[80,91]
                  object: Identifier[80,87] name="console"
                  property: Identifier[88,91] name="log"
                arguments: Literal[92,99] value="Hello" raw="'Hello'"
  body[2]: ExpressionStatement[108,170]
    expression: CallExpression[108,169]
      callee: Identifier[108,110] name="it"
      arguments[0]: Literal[111,134] value="should create the app" raw="'should create the app'"
      arguments[1]: CallExpression[136,168]
        callee: Identifier[136,148] name="waitForAsync"
        arguments: ArrowFunctionExpression[149,167]
          body: BlockStatement[155,167]
  body[3]: ExpressionStatement[172,305]
    expression: CallExpression[172,304]
      callee: Identifier[172,174] name="it"
      arguments[0]: Literal[175,268] value="does something really long and complicated so I have to write a very long name for the test" raw="\"does something really long and complicated so I have to write a very long name for the test\""
      arguments[1]: CallExpression[270,303]
        callee: Identifier[270,282] name="waitForAsync"
        arguments: ArrowFunctionExpression[283,302]
          body: BlockStatement[289,302]
  body[4]: ExpressionStatement[307,511]
    expression: CallExpression[307,510]
      callee: Identifier[307,309] name="it"
      arguments[0]: Literal[310,403] value="does something really long and complicated so I have to write a very long name for the test" raw="\"does something really long and complicated so I have to write a very long name for the test\""
      arguments[1]: CallExpression[405,509]
        callee: Identifier[405,417] name="waitForAsync"
        arguments: ArrowFunctionExpression[418,508] expression
          body: NewExpression[424,508]
            callee: Identifier[428,508] name="SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS"
  body[5]: FunctionDeclaration[699,738]
    id: Identifier[708,709] name="x"
    body: BlockStatement[712,738]
      body: ExpressionStatement[714,736]
        expression: CallExpression[714,736]
          callee: Identifier[714,726] name="waitForAsync"
          arguments: ArrowFunctionExpression[727,735]
            body: BlockStatement[733,735]
```

## prints {"mode":"beautify"}: code

```
beforeEach(waitForAsync(() => {}));
afterAll(
  waitForAsync(
    () => {
      console.log("Hello");
    }
  )
);
it("should create the app", waitForAsync(() => {}));
it(
  "does something really long and complicated so I have to write a very long name for the test",
  waitForAsync(() => {})
);
it(
  "does something really long and complicated so I have to write a very long name for the test",
  waitForAsync(
    () => new SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS
  )
);
function x() {
  waitForAsync(() => {});
}
```

## prints {"mode":"minify"}: code

```
beforeEach(waitForAsync(()=>{}));afterAll(waitForAsync(()=>{console.log("Hello")}));it("should create the app",waitForAsync(()=>{}));it("does something really long and complicated so I have to write a very long name for the test",waitForAsync(()=>{}));it("does something really long and complicated so I have to write a very long name for the test",waitForAsync(()=>new SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS));function x(){waitForAsync(()=>{})}
```

## prints {"mode":"copy"}: code

```
beforeEach(waitForAsync(() => {
  // code
}));

afterAll(waitForAsync(() => {
  console.log('Hello');
}));

it('should create the app', waitForAsync(() => {
  //code
}));

it("does something really long and complicated so I have to write a very long name for the test", waitForAsync(() => {
  // code
}));

it("does something really long and complicated so I have to write a very long name for the test", waitForAsync(() => new SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS));

/*
* isTestCall(parent) should only be called when parent exists
* and parent.type is CallExpression. This test makes sure that
* no errors are thrown when calling isTestCall(parent)
*/
function x() { waitForAsync(() => {}) }

```
