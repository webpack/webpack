## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,26] ,[26,27] name[28,31] ,[31,32] name[33,37] ,[37,38] name[39,46] )[46,47] {[48,49] if[51,53] ([54,55] name[55,64] )[64,65] try[66,69] {[70,71] return[72,78] name[79,82] ([82,83] )[83,84] ;[84,85] }[86,87] catch[89,94] {[95,96] name[97,104] ([104,105] string[105,112|106,111]="catch" )[112,113] ;[113,114] }[115,116] finally[118,125] {[126,127] name[128,135] ([135,136] string[136,145|137,144]="finally" )[145,146] ;[146,147] }[148,149] else[151,155] throw[156,161] name[162,166] ([166,167] )[167,168] ;[168,169] }[170,171] end=172
```

## parses: tree

```
Program[0,172] sourceType="module"
  body: FunctionDeclaration[0,171]
    id: Identifier[9,16] name="tryExit"
    params[0]: Identifier[17,26] name="condition"
    params[1]: Identifier[28,31] name="run"
    params[2]: Identifier[33,37] name="fail"
    params[3]: Identifier[39,46] name="observe"
    body: BlockStatement[48,171]
      body: IfStatement[51,169]
        test: Identifier[55,64] name="condition"
        consequent: TryStatement[66,149]
          block: BlockStatement[70,87]
            body: ReturnStatement[72,85]
              argument: CallExpression[79,84]
                callee: Identifier[79,82] name="run"
          handler: CatchClause[89,116]
            body: BlockStatement[95,116]
              body: ExpressionStatement[97,114]
                expression: CallExpression[97,113]
                  callee: Identifier[97,104] name="observe"
                  arguments: Literal[105,112] value="catch" raw="\"catch\""
          finalizer: BlockStatement[126,149]
            body: ExpressionStatement[128,147]
              expression: CallExpression[128,146]
                callee: Identifier[128,135] name="observe"
                arguments: Literal[136,145] value="finally" raw="\"finally\""
        alternate: ThrowStatement[156,169]
          argument: CallExpression[162,168]
            callee: Identifier[162,166] name="fail"
```

## prints {"mode":"beautify"}: code

```
function tryExit(condition, run, fail, observe) {
  if (condition) try {
    return run();
  } catch {
    observe("catch");
  } finally {
    observe("finally");
  } else throw fail();
}
```

## prints {"mode":"minify"}: code

```
function tryExit(condition,run,fail,observe){if(condition)try{return run()}catch{observe("catch")}finally{observe("finally")}else throw fail()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function tryExit(condition,run,fail,observe){if(!condition)throw fail();try{return run()}catch{observe("catch")}finally{observe("finally")}}
```

## prints {"mode":"minify","compress":{"if_return":false},"mangle":false}: code

```
function tryExit(condition,run,fail,observe){if(!condition)throw fail();try{return run()}catch{observe("catch")}finally{observe("finally")}}
```

## prints {"mode":"minify","compress":false,"mangle":false}: code

```
function tryExit(condition,run,fail,observe){if(condition)try{return run()}catch{observe("catch")}finally{observe("finally")}else throw fail()}
```

## prints {"mode":"copy"}: code

```
function tryExit(condition, run, fail, observe) {
	if (condition) try { return run(); }
	catch { observe("catch"); }
	finally { observe("finally"); }
	else throw fail();
}

```
