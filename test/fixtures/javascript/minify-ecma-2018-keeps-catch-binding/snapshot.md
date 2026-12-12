## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,20] )[20,21] {[22,23] try[25,28] {[29,30] return[33,39] name[40,43] ([43,44] )[44,45] ;[45,46] }[48,49] catch[50,55] ([56,57] name[57,62] )[62,63] {[64,65] return[68,74] string[75,83|76,82]="failed" ;[83,84] }[86,87] }[88,89] name[90,97] .[97,98] name[98,101] ([101,102] name[102,109] ([109,110] function[110,118] ([119,120] )[120,121] {[122,123] throw[124,129] new[130,133] name[134,139] ([139,140] string[140,143|141,142]="x" )[143,144] ;[144,145] }[146,147] )[147,148] ,[148,149] name[150,157] ([157,158] function[158,166] ([167,168] )[168,169] {[170,171] return[172,178] string[179,183|180,182]="ok" ;[183,184] }[185,186] )[186,187] )[187,188] ;[188,189] end=190
```

## parses: tree

```
Program[0,190] sourceType="module"
  body[0]: FunctionDeclaration[0,89]
    id: Identifier[9,16] name="attempt"
    params: Identifier[17,20] name="run"
    body: BlockStatement[22,89]
      body: TryStatement[25,87]
        block: BlockStatement[29,49]
          body: ReturnStatement[33,46]
            argument: CallExpression[40,45]
              callee: Identifier[40,43] name="run"
        handler: CatchClause[50,87]
          param: Identifier[57,62] name="error"
          body: BlockStatement[64,87]
            body: ReturnStatement[68,84]
              argument: Literal[75,83] value="failed" raw="\"failed\""
  body[1]: ExpressionStatement[90,189]
    expression: CallExpression[90,188]
      callee: MemberExpression[90,101]
        object: Identifier[90,97] name="console"
        property: Identifier[98,101] name="log"
      arguments[0]: CallExpression[102,148]
        callee: Identifier[102,109] name="attempt"
        arguments: FunctionExpression[110,147]
          body: BlockStatement[122,147]
            body: ThrowStatement[124,145]
              argument: NewExpression[130,144]
                callee: Identifier[134,139] name="Error"
                arguments: Literal[140,143] value="x" raw="\"x\""
      arguments[1]: CallExpression[150,187]
        callee: Identifier[150,157] name="attempt"
        arguments: FunctionExpression[158,186]
          body: BlockStatement[170,186]
            body: ReturnStatement[172,184]
              argument: Literal[179,183] value="ok" raw="\"ok\""
```

## prints {"mode":"beautify"}: code

```
function attempt(run) {
  try {
    return run();
  } catch (error) {
    return "failed";
  }
}
console.log(
  attempt(
    function() {
      throw new Error("x");
    }
  ),
  attempt(
    function() {
      return "ok";
    }
  )
);
```

## prints {"mode":"minify"}: code

```
function attempt(run){try{return run()}catch(error){return"failed"}}console.log(attempt(function(){throw new Error("x")}),attempt(function(){return"ok"}));
```

## prints {"mode":"minify","compress":{},"ecma":2018,"mangle":false}: code

```
function attempt(run){try{return run()}catch(error){return`failed`}}console.log(attempt(function(){throw Error(`x`)}),attempt(function(){return`ok`}));
```

## prints {"mode":"minify","compress":{},"ecma":2019,"mangle":false}: code

```
function attempt(run){try{return run()}catch{return`failed`}}console.log(attempt(function(){throw Error(`x`)}),attempt(function(){return`ok`}));
```

## prints {"mode":"copy"}: code

```
function attempt(run) {
	try {
		return run();
	} catch (error) {
		return "failed";
	}
}
console.log(attempt(function () { throw new Error("x"); }), attempt(function () { return "ok"; }));

```
