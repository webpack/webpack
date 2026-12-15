## tokenizes: tokens

```
comment[0,76|2,76|0,2]// comment[77,136|79,136|77,79]// function[137,145] name[146,150] ([150,151] name[151,154] )[154,155] {[156,157] name[159,162] ([162,163] )[163,164] ;[164,165] }[166,167] name[168,172] ([172,173] function[173,181] ([182,183] )[183,184] {[185,186] }[186,187] )[187,188] ;[188,189] ([190,191] function[191,199] ([200,201] name[201,204] )[204,205] {[206,207] name[209,212] ([212,213] )[213,214] ;[214,215] }[216,217] )[217,218] ([218,219] function[219,227] ([228,229] )[229,230] {[231,232] }[232,233] )[233,234] ;[234,235] ([236,237] function[237,245] ([246,247] name[247,250] )[250,251] {[252,253] name[255,258] ([258,259] )[259,260] ;[260,261] name[263,270] .[270,271] name[271,274] ([274,275] string[275,282|276,281]="after" )[282,283] ;[283,284] }[285,286] )[286,287] ([287,288] ([288,289] )[289,290] =>[291,293] {[294,295] }[295,296] )[296,297] ;[297,298] end=299
```

## parses: tree

```
Program[0,299] sourceType="module"
  body[0]: FunctionDeclaration[137,167]
    id: Identifier[146,150] name="once"
    params: Identifier[151,154] name="run"
    body: BlockStatement[156,167]
      body: ExpressionStatement[159,165]
        expression: CallExpression[159,164]
          callee: Identifier[159,162] name="run"
  body[1]: ExpressionStatement[168,189]
    expression: CallExpression[168,188]
      callee: Identifier[168,172] name="once"
      arguments: FunctionExpression[173,187]
        body: BlockStatement[185,187]
  body[2]: ExpressionStatement[190,235]
    expression: CallExpression[190,234]
      callee: FunctionExpression[191,217]
        params: Identifier[201,204] name="run"
        body: BlockStatement[206,217]
          body: ExpressionStatement[209,215]
            expression: CallExpression[209,214]
              callee: Identifier[209,212] name="run"
      arguments: FunctionExpression[219,233]
        body: BlockStatement[231,233]
  body[3]: ExpressionStatement[236,298]
    expression: CallExpression[236,297]
      callee: FunctionExpression[237,286]
        params: Identifier[247,250] name="run"
        body: BlockStatement[252,286]
          body[0]: ExpressionStatement[255,261]
            expression: CallExpression[255,260]
              callee: Identifier[255,258] name="run"
          body[1]: ExpressionStatement[263,284]
            expression: CallExpression[263,283]
              callee: MemberExpression[263,274]
                object: Identifier[263,270] name="console"
                property: Identifier[271,274] name="log"
              arguments: Literal[275,282] value="after" raw="\"after\""
      arguments: ArrowFunctionExpression[288,296]
        body: BlockStatement[294,296]
```

## prints {"mode":"beautify"}: code

```
function once(run) {
  run();
}
once(function() {});
(
  function(run) {
    run();
  }
)(function() {});
(
  function(run) {
    run();
    console.log("after");
  }
)(() => {});
```

## prints {"mode":"minify"}: code

```
function once(run){run()}once(function(){});(function(run){run()})(function(){});(function(run){run();console.log("after")})(()=>{});
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
(function(run){run()})(function(){});(function(run){run()})(function(){});(function(run){run(),console.log("after")})(()=>{});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function once(run){run()}once(function(){}),function(run){run()}(function(){}),function(run){run(),console.log("after")}(()=>{});
```

## prints {"mode":"copy"}: code

```
// A function of an empty body passed to a parameter called once stays where
// it is passed: moved there, its call would print as `()`.
function once(run) {
	run();
}
once(function () {});
(function (run) {
	run();
})(function () {});
(function (run) {
	run();
	console.log("after");
})(() => {});

```
