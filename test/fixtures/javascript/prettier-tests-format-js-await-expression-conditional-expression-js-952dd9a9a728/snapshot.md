## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] const[23,28] name[29,35] =[36,37] typeof[38,44] name[45,47] ==/!=/===/!==[48,51] string[52,62|53,61]="function" ?[63,64] name[65,70] name[71,73] ([73,74] )[74,75] :[76,77] null[78,82] ;[82,83] }[84,85] ([87,88] name[88,93] function[94,102] ([102,103] )[103,104] {[105,106] name[109,116] .[116,117] name[117,120] ([120,121] name[126,131] ([132,133] true[133,137] ?[138,139] name[140,147] .[147,148] name[148,155] ([155,156] string[156,159|157,158]="A" )[159,160] :[161,162] name[163,170] .[170,171] name[171,178] ([178,179] string[179,182|180,181]="B" )[182,183] )[183,184] )[187,188] ;[188,189] }[190,191] )[191,192] ([192,193] )[193,194] name[196,201] function[202,210] name[211,213] ([213,214] )[214,215] {[216,217] name[220,225] ([226,227] name[227,237] &&[238,240] name[241,251] .[251,252] name[252,263] ([263,264] false[264,269] )[269,270] )[270,271] ;[271,272] name[275,280] name[281,291] &&[292,294] name[295,305] .[305,306] name[306,317] ([317,318] false[318,323] )[323,324] }[325,326] end=327
```

## parses: tree

```
Program[0,327] sourceType="module"
  body[0]: FunctionDeclaration[0,85] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,85]
      body: VariableDeclaration[23,83] kind="const"
        declarations: VariableDeclarator[29,82]
          id: Identifier[29,35] name="result"
          init: ConditionalExpression[38,82]
            test: BinaryExpression[38,62] operator="==="
              left: UnaryExpression[38,47] prefix operator="typeof"
                argument: Identifier[45,47] name="fn"
              right: Literal[52,62] value="function" raw="'function'"
            consequent: AwaitExpression[65,75]
              argument: CallExpression[71,75]
                callee: Identifier[71,73] name="fn"
            alternate: Literal[78,82] raw="null"
  body[1]: ExpressionStatement[87,194]
    expression: CallExpression[87,194]
      callee: FunctionExpression[88,191] async
        body: BlockStatement[105,191]
          body: ExpressionStatement[109,189]
            expression: CallExpression[109,188]
              callee: MemberExpression[109,120]
                object: Identifier[109,116] name="console"
                property: Identifier[117,120] name="log"
              arguments: AwaitExpression[126,184]
                argument: ConditionalExpression[133,183]
                  test: Literal[133,137] value=true raw="true"
                  consequent: CallExpression[140,160]
                    callee: MemberExpression[140,155]
                      object: Identifier[140,147] name="Promise"
                      property: Identifier[148,155] name="resolve"
                    arguments: Literal[156,159] value="A" raw="\"A\""
                  alternate: CallExpression[163,183]
                    callee: MemberExpression[163,178]
                      object: Identifier[163,170] name="Promise"
                      property: Identifier[171,178] name="resolve"
                    arguments: Literal[179,182] value="B" raw="\"B\""
  body[2]: FunctionDeclaration[196,326] async
    id: Identifier[211,213] name="f2"
    body: BlockStatement[216,326]
      body[0]: ExpressionStatement[220,272]
        expression: AwaitExpression[220,271]
          argument: LogicalExpression[227,270] operator="&&"
            left: Identifier[227,237] name="spellcheck"
            right: CallExpression[241,270]
              callee: MemberExpression[241,263]
                object: Identifier[241,251] name="spellcheck"
                property: Identifier[252,263] name="setChecking"
              arguments: Literal[264,269] value=false raw="false"
      body[1]: ExpressionStatement[275,324]
        expression: LogicalExpression[275,324] operator="&&"
          left: AwaitExpression[275,291]
            argument: Identifier[281,291] name="spellcheck"
          right: CallExpression[295,324]
            callee: MemberExpression[295,317]
              object: Identifier[295,305] name="spellcheck"
              property: Identifier[306,317] name="setChecking"
            arguments: Literal[318,323] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
async function f() {
  const result = typeof fn === "function" ? await fn() : null;
}

(
  async function () {
    console.log(await (true ? Promise.resolve("A") : Promise.resolve("B")));
  }
)();

async function f2() {
  await (spellcheck && spellcheck.setChecking(false));
  await spellcheck && spellcheck.setChecking(false);
}
```

## prints {"mode":"minify"}: code

```
async function f(){const result=typeof fn==="function"?await fn():null}(async function(){console.log(await(true?Promise.resolve("A"):Promise.resolve("B")))})();async function f2(){await(spellcheck&&spellcheck.setChecking(false));await spellcheck&&spellcheck.setChecking(false)}
```

## prints {"mode":"copy"}: code

```
async function f() {
  const result = typeof fn === 'function' ? await fn() : null;
}

(async function() {
  console.log(
    await (true ? Promise.resolve("A") : Promise.resolve("B"))
  );
})()

async function f2() {
  await (spellcheck && spellcheck.setChecking(false));
  await spellcheck && spellcheck.setChecking(false)
}

```
