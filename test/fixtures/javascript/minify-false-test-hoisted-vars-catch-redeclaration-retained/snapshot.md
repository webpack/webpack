## tokenizes: tokens

```
var[0,3] name[4,10] =[10,11] [[11,12] ][12,13] ;[13,14] try[14,17] {[17,18] throw[18,23] num[24,25] }[25,26] catch[26,31] ([31,32] name[32,37] )[37,38] {[38,39] if[39,41] ([41,42] ([42,43] name[43,49] .[49,50] name[50,54] ([54,55] string[55,61|56,60]="test" )[61,62] ,[62,63] false[63,68] )[68,69] )[69,70] {[70,71] if[71,73] ([73,74] num[74,75] )[75,76] var[76,79] name[80,85] =[85,86] num[86,87] }[87,88] name[88,95] .[95,96] name[96,99] ([99,100] name[100,105] )[105,106] }[106,107] name[107,114] .[114,115] name[115,118] ([118,119] typeof[119,125] name[126,131] ,[131,132] name[132,138] .[138,139] name[139,143] ([143,144] string[144,147|145,146]="|" )[147,148] )[148,149] ;[149,150] end=151
```

## parses: tree

```
Program[0,151] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[11,13]
  body[1]: TryStatement[14,107]
    block: BlockStatement[17,26]
      body: ThrowStatement[18,25]
        argument: Literal[24,25] value=7 raw="7"
    handler: CatchClause[26,107]
      param: Identifier[32,37] name="error"
      body: BlockStatement[38,107]
        body[0]: IfStatement[39,88]
          test: SequenceExpression[43,68]
            expressions[0]: CallExpression[43,62]
              callee: MemberExpression[43,54]
                object: Identifier[43,49] name="events"
                property: Identifier[50,54] name="push"
              arguments: Literal[55,61] value="test" raw="\"test\""
            expressions[1]: Literal[63,68] value=false raw="false"
          consequent: BlockStatement[70,88]
            body: IfStatement[71,87]
              test: Literal[74,75] value=1 raw="1"
              consequent: VariableDeclaration[76,87] kind="var"
                declarations: VariableDeclarator[80,87]
                  id: Identifier[80,85] name="error"
                  init: Literal[86,87] value=0 raw="0"
        body[1]: ExpressionStatement[88,106]
          expression: CallExpression[88,106]
            callee: MemberExpression[88,99]
              object: Identifier[88,95] name="console"
              property: Identifier[96,99] name="log"
            arguments: Identifier[100,105] name="error"
  body[2]: ExpressionStatement[107,150]
    expression: CallExpression[107,149]
      callee: MemberExpression[107,118]
        object: Identifier[107,114] name="console"
        property: Identifier[115,118] name="log"
      arguments[0]: UnaryExpression[119,131] prefix operator="typeof"
        argument: Identifier[126,131] name="error"
      arguments[1]: CallExpression[132,148]
        callee: MemberExpression[132,143]
          object: Identifier[132,138] name="events"
          property: Identifier[139,143] name="join"
        arguments: Literal[144,147] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
var events = [];
try {
  throw 7;
} catch (error) {
  if (events.push("test"), false) {
    if (1) var error = 0;
  }
  console.log(error);
}
console.log(typeof error, events.join("|"));
```

## prints {"mode":"minify"}: code

```
var events=[];try{throw 7}catch(error){if(events.push("test"),false){if(1)var error=0}console.log(error)}console.log(typeof error,events.join("|"));
```

## prints {"mode":"minify","compress":{"defaults":false,"booleans":true,"conditionals":true,"side_effects":true,"dead_code":true},"mangle":false,"module":false,"ecma":2020,"sourceType":"script"}: code

```
var events=[];try{throw 7}catch(error){if(events.push(`test`),0)var error;console.log(error)}console.log(typeof error,events.join(`|`));
```

## prints {"mode":"copy"}: code

```
var events=[];try{throw 7}catch(error){if((events.push("test"),false)){if(1)var error=0}console.log(error)}console.log(typeof error,events.join("|"));

```
