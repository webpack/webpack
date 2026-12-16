## tokenizes: tokens

```
function[0,8] *[8,9] name[10,13] ([13,14] )[14,15] {[15,16] if[16,18] ([18,19] ([19,20] name[20,25] num[26,27] ,[27,28] false[28,33] )[33,34] )[34,35] {[35,36] if[36,38] ([38,39] name[39,46] ([46,47] )[47,48] )[48,49] var[49,52] name[53,59] =[59,60] name[60,63] ([63,64] )[64,65] }[65,66] return[66,72] name[73,77] ([77,78] string[78,93|79,92]="typeof ignore" )[93,94] }[94,95] var[95,98] name[99,107] =[107,108] name[108,111] ([111,112] )[112,113] ;[113,114] name[114,121] .[121,122] name[122,125] ([125,126] name[126,134] .[134,135] name[135,139] ([139,140] )[140,141] .[141,142] name[142,147] ,[147,148] name[148,156] .[156,157] name[157,161] ([161,162] )[162,163] .[163,164] name[164,169] )[169,170] ;[170,171] end=172
```

## parses: tree

```
Program[0,172] sourceType="module"
  body[0]: FunctionDeclaration[0,95] generator
    id: Identifier[10,13] name="run"
    body: BlockStatement[15,95]
      body[0]: IfStatement[16,66]
        test: SequenceExpression[20,33]
          expressions[0]: YieldExpression[20,27]
            argument: Literal[26,27] value=1 raw="1"
          expressions[1]: Literal[28,33] value=false raw="false"
        consequent: BlockStatement[35,66]
          body: IfStatement[36,65]
            test: CallExpression[39,48]
              callee: Identifier[39,46] name="unknown"
            consequent: VariableDeclaration[49,65] kind="var"
              declarations: VariableDeclarator[53,65]
                id: Identifier[53,59] name="ignore"
                init: CallExpression[60,65]
                  callee: Identifier[60,63] name="bad"
      body[1]: ReturnStatement[66,94]
        argument: CallExpression[73,94]
          callee: Identifier[73,77] name="eval"
          arguments: Literal[78,93] value="typeof ignore" raw="\"typeof ignore\""
  body[1]: VariableDeclaration[95,114] kind="var"
    declarations: VariableDeclarator[99,113]
      id: Identifier[99,107] name="iterator"
      init: CallExpression[108,113]
        callee: Identifier[108,111] name="run"
  body[2]: ExpressionStatement[114,171]
    expression: CallExpression[114,170]
      callee: MemberExpression[114,125]
        object: Identifier[114,121] name="console"
        property: Identifier[122,125] name="log"
      arguments[0]: MemberExpression[126,147]
        object: CallExpression[126,141]
          callee: MemberExpression[126,139]
            object: Identifier[126,134] name="iterator"
            property: Identifier[135,139] name="next"
        property: Identifier[142,147] name="value"
      arguments[1]: MemberExpression[148,169]
        object: CallExpression[148,163]
          callee: MemberExpression[148,161]
            object: Identifier[148,156] name="iterator"
            property: Identifier[157,161] name="next"
        property: Identifier[164,169] name="value"
```

## prints {"mode":"beautify"}: code

```
function* run() {
  if (yield 1, false) {
    if (unknown()) var ignore = bad();
  }
  return eval("typeof ignore");
}
var iterator = run();
console.log(iterator.next().value, iterator.next().value);
```

## prints {"mode":"minify"}: code

```
function*run(){if(yield 1,false){if(unknown())var ignore=bad()}return eval("typeof ignore")}var iterator=run();console.log(iterator.next().value,iterator.next().value);
```

## prints {"mode":"minify","compress":{"defaults":false,"booleans":true,"conditionals":true,"side_effects":true,"dead_code":true},"mangle":false,"module":false,"ecma":2020,"sourceType":"script"}: code

```
function*run(){if(yield 1,0)var ignore;return eval(`typeof ignore`)}var iterator=run();console.log(iterator.next().value,iterator.next().value);
```

## prints {"mode":"copy"}: code

```
function* run(){if((yield 1,false)){if(unknown())var ignore=bad()}return eval("typeof ignore")}var iterator=run();console.log(iterator.next().value,iterator.next().value);

```
