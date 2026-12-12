## tokenizes: tokens

```
name[0,4] ([4,5] string[5,30|6,29]="comments after callback" ,[30,31] ([32,33] )[33,34] =>[35,37] {[38,39] name[42,45] ([45,46] )[46,47] ;[47,48] }[49,50] ,[50,51] comment[52,60|54,60|52,54]// comment[61,70|63,70|61,63]// comment[71,79|73,79|71,73]// num[80,85] )[85,86] ;[86,87] name[89,91] ([91,92] string[92,117|93,116]="comments before timeout" ,[117,118] function[119,127] ([128,129] name[129,133] )[133,134] {[135,136] name[139,143] ([143,144] )[144,145] ;[145,146] }[147,148] ,[148,149] comment[150,158|152,158|150,152]// comment[159,168|161,168|159,161]// num[169,174] )[174,175] ;[175,176] name[178,186] .[186,187] name[187,191] ([191,192] string[192,217|193,216]="comments after callback" ,[217,218] ([219,220] )[220,221] =>[222,224] {[225,226] name[229,232] ([232,233] )[233,234] ;[234,235] }[236,237] ,[237,238] comment[239,247|241,247|239,241]// comment[248,257|250,257|248,250]// num[258,263] )[263,264] ;[264,265] name[267,271] ([271,272] string[272,298|273,297]="comments before callback" ,[298,299] comment[300,308|302,308|300,302]// comment[309,318|311,318|309,311]// ([319,320] )[320,321] =>[322,324] {[325,326] name[329,332] ([332,333] )[333,334] ;[334,335] }[336,337] )[337,338] ;[338,339] end=340
```

## parses: tree

```
Program[0,340] sourceType="module"
  body[0]: ExpressionStatement[0,87]
    expression: CallExpression[0,86]
      callee: Identifier[0,4] name="test"
      arguments[0]: Literal[5,30] value="comments after callback" raw="\"comments after callback\""
      arguments[1]: ArrowFunctionExpression[32,50]
        body: BlockStatement[38,50]
          body: ExpressionStatement[42,48]
            expression: CallExpression[42,47]
              callee: Identifier[42,45] name="run"
      arguments[2]: Literal[80,85] value=60000 raw="60000"
  body[1]: ExpressionStatement[89,176]
    expression: CallExpression[89,175]
      callee: Identifier[89,91] name="it"
      arguments[0]: Literal[92,117] value="comments before timeout" raw="\"comments before timeout\""
      arguments[1]: FunctionExpression[119,148]
        params: Identifier[129,133] name="done"
        body: BlockStatement[135,148]
          body: ExpressionStatement[139,146]
            expression: CallExpression[139,145]
              callee: Identifier[139,143] name="done"
      arguments[2]: Literal[169,174] value=60000 raw="60000"
  body[2]: ExpressionStatement[178,265]
    expression: CallExpression[178,264]
      callee: MemberExpression[178,191]
        object: Identifier[178,186] name="describe"
        property: Identifier[187,191] name="only"
      arguments[0]: Literal[192,217] value="comments after callback" raw="\"comments after callback\""
      arguments[1]: ArrowFunctionExpression[219,237]
        body: BlockStatement[225,237]
          body: ExpressionStatement[229,235]
            expression: CallExpression[229,234]
              callee: Identifier[229,232] name="run"
      arguments[2]: Literal[258,263] value=60000 raw="60000"
  body[3]: ExpressionStatement[267,339]
    expression: CallExpression[267,338]
      callee: Identifier[267,271] name="test"
      arguments[0]: Literal[272,298] value="comments before callback" raw="\"comments before callback\""
      arguments[1]: ArrowFunctionExpression[319,337]
        body: BlockStatement[325,337]
          body: ExpressionStatement[329,335]
            expression: CallExpression[329,334]
              callee: Identifier[329,332] name="run"
```

## prints {"mode":"beautify"}: code

```
test(
  "comments after callback",
  () => {
    run();
  },
  6e4
);
it(
  "comments before timeout",
  function(done) {
    done();
  },
  6e4
);
describe.only(
  "comments after callback",
  () => {
    run();
  },
  6e4
);
test(
  "comments before callback",
  () => {
    run();
  }
);
```

## prints {"mode":"minify"}: code

```
test("comments after callback",()=>{run()},6e4);it("comments before timeout",function(done){done()},6e4);describe.only("comments after callback",()=>{run()},6e4);test("comments before callback",()=>{run()});
```

## prints {"mode":"copy"}: code

```
test("comments after callback", () => {
  run();
}, // first
// second
// third
60000);

it("comments before timeout", function (done) {
  done();
},
// first
// second
60000);

describe.only("comments after callback", () => {
  run();
}, // first
// second
60000);

test("comments before callback", // first
// second
() => {
  run();
});

```
