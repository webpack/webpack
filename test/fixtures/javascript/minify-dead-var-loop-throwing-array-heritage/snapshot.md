## tokenizes: tokens

```
var[0,3] name[4,8] =[8,9] [[9,10] ][10,11] ;[11,12] try[12,15] {[15,16] for[16,19] ([19,20] var[20,23] name[24,26] =[26,27] [[27,28] class[28,33] extends[34,41] [[42,43] void[43,47] num[48,49] ][49,50] [[50,51] num[51,52] ][52,53] {[53,54] }[54,55] ][55,56] ;[56,57] false[57,62] ;[62,63] )[63,64] {[64,65] var[65,68] name[69,70] =[70,71] num[71,72] }[72,73] }[73,74] catch[74,79] ([79,80] name[80,85] )[85,86] {[86,87] name[87,91] .[91,92] name[92,96] ([96,97] name[97,102] .[102,103] name[103,107] )[107,108] }[108,109] name[109,116] .[116,117] name[117,120] ([120,121] name[121,125] .[125,126] name[126,130] ([130,131] )[131,132] ,[132,133] name[133,139] .[139,140] name[140,149] .[149,150] name[150,164] .[164,165] name[165,169] ([169,170] name[170,180] ,[180,181] string[181,184|182,183]="a" )[184,185] )[185,186] ;[186,187] end=188
```

## parses: tree

```
Program[0,188] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="var"
    declarations: VariableDeclarator[4,11]
      id: Identifier[4,8] name="seen"
      init: ArrayExpression[9,11]
  body[1]: TryStatement[12,109]
    block: BlockStatement[15,74]
      body: ForStatement[16,73]
        init: VariableDeclaration[20,56] kind="var"
          declarations: VariableDeclarator[24,56]
            id: Identifier[24,26] name="se"
            init: ArrayExpression[27,56]
              elements: ClassExpression[28,55]
                superClass: MemberExpression[42,53] computed
                  object: ArrayExpression[42,50]
                    elements: UnaryExpression[43,49] prefix operator="void"
                      argument: Literal[48,49] value=0 raw="0"
                  property: Literal[51,52] value=0 raw="0"
                body: ClassBody[53,55]
        test: Literal[57,62] value=false raw="false"
        body: BlockStatement[64,73]
          body: VariableDeclaration[65,72] kind="var"
            declarations: VariableDeclarator[69,72]
              id: Identifier[69,70] name="a"
              init: Literal[71,72] value=0 raw="0"
    handler: CatchClause[74,109]
      param: Identifier[80,85] name="error"
      body: BlockStatement[86,109]
        body: ExpressionStatement[87,108]
          expression: CallExpression[87,108]
            callee: MemberExpression[87,96]
              object: Identifier[87,91] name="seen"
              property: Identifier[92,96] name="push"
            arguments: MemberExpression[97,107]
              object: Identifier[97,102] name="error"
              property: Identifier[103,107] name="name"
  body[2]: ExpressionStatement[109,187]
    expression: CallExpression[109,186]
      callee: MemberExpression[109,120]
        object: Identifier[109,116] name="console"
        property: Identifier[117,120] name="log"
      arguments[0]: CallExpression[121,132]
        callee: MemberExpression[121,130]
          object: Identifier[121,125] name="seen"
          property: Identifier[126,130] name="join"
      arguments[1]: CallExpression[133,185]
        callee: MemberExpression[133,169]
          object: MemberExpression[133,164]
            object: MemberExpression[133,149]
              object: Identifier[133,139] name="Object"
              property: Identifier[140,149] name="prototype"
            property: Identifier[150,164] name="hasOwnProperty"
          property: Identifier[165,169] name="call"
        arguments[0]: Identifier[170,180] name="globalThis"
        arguments[1]: Literal[181,184] value="a" raw="\"a\""
```

## prints {"mode":"beautify"}: code

```
var seen = [];
try {
  for (var se = [class extends [void 0][0] {}]; false;) {
    var a = 0;
  }
} catch (error) {
  seen.push(error.name);
}
console.log(seen.join(), Object.prototype.hasOwnProperty.call(globalThis, "a"));
```

## prints {"mode":"minify"}: code

```
var seen=[];try{for(var se=[class extends[void 0][0]{}];false;){var a=0}}catch(error){seen.push(error.name)}console.log(seen.join(),Object.prototype.hasOwnProperty.call(globalThis,"a"));
```

## prints {"ecma":2020,"module":false,"compress":{},"mangle":false,"mode":"minify"}: code

```
var seen=[];try{var se=[class extends(void 0){}],a}catch(error){seen.push(error.name)}console.log(seen.join(),Object.prototype.hasOwnProperty.call(globalThis,`a`));
```

## prints {"mode":"copy"}: code

```
var seen=[];try{for(var se=[class extends [void 0][0]{}];false;){var a=0}}catch(error){seen.push(error.name)}console.log(seen.join(),Object.prototype.hasOwnProperty.call(globalThis,"a"));

```
