## tokenizes: tokens

```
name[0,6] =[7,8] ([9,10] name[10,15] function[16,24] ([25,26] )[26,27] {[28,29] var[30,33] name[34,35] =[36,37] [[38,39] ][39,40] ;[40,41] for[42,45] ([46,47] name[47,50] name[51,52] =[53,54] num[55,56] ;[56,57] name[58,59] </>/<=/>=[60,61] num[62,63] ;[63,64] name[65,66] ++/--[66,68] )[68,69] {[70,71] name[72,73] .[73,74] name[74,78] ([78,79] name[79,84] name[85,92] .[92,93] name[93,100] ([100,101] name[101,102] )[102,103] )[103,104] }[105,106] for[107,110] ([111,112] const[112,117] name[118,119] name[120,122] [[123,124] num[124,125] ,[125,126] num[127,128] ][128,129] )[129,130] {[131,132] name[133,138] null[139,143] ;[143,144] name[145,146] .[146,147] name[147,151] ([151,152] ([152,153] )[153,154] =>[155,157] name[158,159] )[159,160] }[161,162] return[163,169] name[170,171] .[171,172] name[172,175] ([175,176] name[176,177] =>[178,180] typeof[181,187] name[188,189] ==/!=/===/!==[190,193] string[194,204|195,203]="function" ?[205,206] name[207,208] ([208,209] )[209,210] :[211,212] name[213,214] )[214,215] .[215,216] name[216,220] ([220,221] )[221,222] }[223,224] )[224,225] ([225,226] )[226,227] ;[227,228] end=228
```

## parses: tree

```
Program[0,228] sourceType="module"
  body: ExpressionStatement[0,228]
    expression: AssignmentExpression[0,227] operator="="
      left: Identifier[0,6] name="result"
      right: CallExpression[9,227]
        callee: FunctionExpression[10,224] async
          body: BlockStatement[28,224]
            body[0]: VariableDeclaration[30,41] kind="var"
              declarations: VariableDeclarator[34,40]
                id: Identifier[34,35] name="s"
                init: ArrayExpression[38,40]
            body[1]: ForStatement[42,106]
              init: VariableDeclaration[47,56] kind="let"
                declarations: VariableDeclarator[51,56]
                  id: Identifier[51,52] name="i"
                  init: Literal[55,56] value=0 raw="0"
              test: BinaryExpression[58,63] operator="<"
                left: Identifier[58,59] name="i"
                right: Literal[62,63] value=3 raw="3"
              update: UpdateExpression[65,68] operator="++"
                argument: Identifier[65,66] name="i"
              body: BlockStatement[70,106]
                body: ExpressionStatement[72,104]
                  expression: CallExpression[72,104]
                    callee: MemberExpression[72,78]
                      object: Identifier[72,73] name="s"
                      property: Identifier[74,78] name="push"
                    arguments: AwaitExpression[79,103]
                      argument: CallExpression[85,103]
                        callee: MemberExpression[85,100]
                          object: Identifier[85,92] name="Promise"
                          property: Identifier[93,100] name="resolve"
                        arguments: Identifier[101,102] name="i"
            body[2]: ForOfStatement[107,162]
              left: VariableDeclaration[112,119] kind="const"
                declarations: VariableDeclarator[118,119]
                  id: Identifier[118,119] name="v"
              right: ArrayExpression[123,129]
                elements[0]: Literal[124,125] value=4 raw="4"
                elements[1]: Literal[127,128] value=5 raw="5"
              body: BlockStatement[131,162]
                body[0]: ExpressionStatement[133,144]
                  expression: AwaitExpression[133,143]
                    argument: Literal[139,143] raw="null"
                body[1]: ExpressionStatement[145,160]
                  expression: CallExpression[145,160]
                    callee: MemberExpression[145,151]
                      object: Identifier[145,146] name="s"
                      property: Identifier[147,151] name="push"
                    arguments: ArrowFunctionExpression[152,159] expression
                      body: Identifier[158,159] name="v"
            body[3]: ReturnStatement[163,222]
              argument: CallExpression[170,222]
                callee: MemberExpression[170,220]
                  object: CallExpression[170,215]
                    callee: MemberExpression[170,175]
                      object: Identifier[170,171] name="s"
                      property: Identifier[172,175] name="map"
                    arguments: ArrowFunctionExpression[176,214] expression
                      params: Identifier[176,177] name="x"
                      body: ConditionalExpression[181,214]
                        test: BinaryExpression[181,204] operator="==="
                          left: UnaryExpression[181,189] prefix operator="typeof"
                            argument: Identifier[188,189] name="x"
                          right: Literal[194,204] value="function" raw="'function'"
                        consequent: CallExpression[207,210]
                          callee: Identifier[207,208] name="x"
                        alternate: Identifier[213,214] name="x"
                  property: Identifier[216,220] name="join"
```

## prints {"mode":"beautify"}: code

```
result =
  async function () {
    var s = [];
    for (let i = 0; i < 3; i++) {
      s.push(await Promise.resolve(i));
    }
    for (const v of [4, 5]) {
      await null;
      s.push(() => v);
    }
    return s.map((x) => typeof x === "function" ? x() : x).join();
  }();
```

## prints {"mode":"minify"}: code

```
result=async function(){var s=[];for(let i=0;i<3;i++){s.push(await Promise.resolve(i))}for(const v of[4,5]){await null;s.push(()=>v)}return s.map(x=>typeof x==="function"?x():x).join()}();
```

## prints {"mode":"minify","compress":{},"mangle":{},"ie8":true}: code

```
result=async function(){var s=[];for(let i=0;i<3;i++)s.push(await Promise.resolve(i));for(let i of[4,5])await null,s.push(()=>i);return s.map(s=>"function"==typeof s?s():s).join()}();
```

## prints {"mode":"minify","compress":{},"mangle":{},"safari10":true}: code

```
result=async function(){var s=[];for(let i=0;i<3;i++)s.push(await Promise.resolve(i));for(let i of[4,5])await null,s.push(()=>i);return s.map(s=>"function"==typeof s?s():s).join()}();
```

## prints {"mode":"minify","compress":{},"mangle":{"ie8":true,"safari10":true}}: code

```
result=async function(){var s=[];for(let i=0;i<3;i++)s.push(await Promise.resolve(i));for(let i of[4,5])await null,s.push(()=>i);return s.map(s=>"function"==typeof s?s():s).join()}();
```

## prints {"mode":"copy"}: code

```
result = (async function () { var s = []; for (let i = 0; i < 3; i++) { s.push(await Promise.resolve(i)) } for (const v of [4, 5]) { await null; s.push(() => v) } return s.map(x => typeof x === 'function' ? x() : x).join() })();
```
