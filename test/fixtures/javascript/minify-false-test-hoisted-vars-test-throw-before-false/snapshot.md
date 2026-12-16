## tokenizes: tokens

```
var[0,3] name[4,10] =[10,11] [[11,12] ][12,13] ;[13,14] function[14,22] name[23,27] ([27,28] )[28,29] {[29,30] name[30,36] .[36,37] name[37,41] ([41,42] string[42,48|43,47]="test" )[48,49] ;[49,50] throw[50,55] string[56,62|57,61]="boom" }[62,63] try[63,66] {[66,67] if[67,69] ([69,70] ([70,71] name[71,75] ([75,76] )[76,77] ,[77,78] false[78,83] )[83,84] )[84,85] {[85,86] if[86,88] ([88,89] name[89,96] ([96,97] )[97,98] )[98,99] var[99,102] name[103,109] =[109,110] name[110,113] ([113,114] )[114,115] }[115,116] }[116,117] catch[117,122] ([122,123] name[123,124] )[124,125] {[125,126] name[126,132] .[132,133] name[133,137] ([137,138] name[138,139] )[139,140] }[140,141] name[141,148] .[148,149] name[149,152] ([152,153] typeof[153,159] name[160,166] ,[166,167] name[167,173] .[173,174] name[174,178] ([178,179] string[179,182|180,181]="|" )[182,183] )[183,184] ;[184,185] end=186
```

## parses: tree

```
Program[0,186] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[11,13]
  body[1]: FunctionDeclaration[14,63]
    id: Identifier[23,27] name="fail"
    body: BlockStatement[29,63]
      body[0]: ExpressionStatement[30,50]
        expression: CallExpression[30,49]
          callee: MemberExpression[30,41]
            object: Identifier[30,36] name="events"
            property: Identifier[37,41] name="push"
          arguments: Literal[42,48] value="test" raw="\"test\""
      body[1]: ThrowStatement[50,62]
        argument: Literal[56,62] value="boom" raw="\"boom\""
  body[2]: TryStatement[63,141]
    block: BlockStatement[66,117]
      body: IfStatement[67,116]
        test: SequenceExpression[71,83]
          expressions[0]: CallExpression[71,77]
            callee: Identifier[71,75] name="fail"
          expressions[1]: Literal[78,83] value=false raw="false"
        consequent: BlockStatement[85,116]
          body: IfStatement[86,115]
            test: CallExpression[89,98]
              callee: Identifier[89,96] name="unknown"
            consequent: VariableDeclaration[99,115] kind="var"
              declarations: VariableDeclarator[103,115]
                id: Identifier[103,109] name="ignore"
                init: CallExpression[110,115]
                  callee: Identifier[110,113] name="bad"
    handler: CatchClause[117,141]
      param: Identifier[123,124] name="e"
      body: BlockStatement[125,141]
        body: ExpressionStatement[126,140]
          expression: CallExpression[126,140]
            callee: MemberExpression[126,137]
              object: Identifier[126,132] name="events"
              property: Identifier[133,137] name="push"
            arguments: Identifier[138,139] name="e"
  body[3]: ExpressionStatement[141,185]
    expression: CallExpression[141,184]
      callee: MemberExpression[141,152]
        object: Identifier[141,148] name="console"
        property: Identifier[149,152] name="log"
      arguments[0]: UnaryExpression[153,166] prefix operator="typeof"
        argument: Identifier[160,166] name="ignore"
      arguments[1]: CallExpression[167,183]
        callee: MemberExpression[167,178]
          object: Identifier[167,173] name="events"
          property: Identifier[174,178] name="join"
        arguments: Literal[179,182] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
var events = [];
function fail() {
  events.push("test");
  throw "boom";
}
try {
  if (fail(), false) {
    if (unknown()) var ignore = bad();
  }
} catch (e) {
  events.push(e);
}
console.log(typeof ignore, events.join("|"));
```

## prints {"mode":"minify"}: code

```
var events=[];function fail(){events.push("test");throw"boom"}try{if(fail(),false){if(unknown())var ignore=bad()}}catch(e){events.push(e)}console.log(typeof ignore,events.join("|"));
```

## prints {"mode":"minify","compress":{"defaults":false,"booleans":true,"conditionals":true,"side_effects":true,"dead_code":true},"mangle":false,"module":false,"ecma":2020,"sourceType":"script"}: code

```
var events=[];function fail(){events.push(`test`);throw`boom`}try{if(fail(),0)var ignore}catch(e){events.push(e)}console.log(typeof ignore,events.join(`|`));
```

## prints {"mode":"copy"}: code

```
var events=[];function fail(){events.push("test");throw "boom"}try{if((fail(),false)){if(unknown())var ignore=bad()}}catch(e){events.push(e)}console.log(typeof ignore,events.join("|"));

```
