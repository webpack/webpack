## tokenizes: tokens

```
for[0,3] ([4,5] const[5,10] name[11,14] comment[15,24|17,24|15,17]// name[27,29] name[30,33] )[33,34] {[35,36] name[39,46] .[46,47] name[47,50] ([50,51] name[51,54] )[54,55] }[56,57] for[59,62] ([63,64] const[64,69] name[70,73] comment[74,83|76,83|74,76]// in[86,88] name[89,92] )[92,93] {[94,95] name[98,105] .[105,106] name[106,109] ([109,110] name[110,113] )[113,114] }[115,116] for[118,121] ([122,123] const[123,128] name[129,132] comment[133,142|135,142|133,135]// name[145,147] name[148,151] )[151,152] {[153,154] }[154,155] for[157,160] ([161,162] const[162,167] name[168,171] comment[172,181|174,181|172,174]// name[184,186] name[187,190] )[190,191] name[192,199] .[199,200] name[200,203] ([203,204] name[204,207] )[207,208] ;[208,209] for[211,214] ([215,216] const[216,221] name[222,225] comment[226,235|228,235|226,228]// name[238,240] [[241,242] comment[243,249|245,249|243,245]// ][252,253] )[253,254] {[255,256] name[259,266] .[266,267] name[267,270] ([270,271] name[271,274] )[274,275] }[276,277] end=278
```

## parses: tree

```
Program[0,278] sourceType="module"
  body[0]: ForOfStatement[0,57]
    left: VariableDeclaration[5,14] kind="const"
      declarations: VariableDeclarator[11,14]
        id: Identifier[11,14] name="foo"
    right: Identifier[30,33] name="bar"
    body: BlockStatement[35,57]
      body: ExpressionStatement[39,55]
        expression: CallExpression[39,55]
          callee: MemberExpression[39,50]
            object: Identifier[39,46] name="console"
            property: Identifier[47,50] name="log"
          arguments: Identifier[51,54] name="foo"
  body[1]: ForInStatement[59,116]
    left: VariableDeclaration[64,73] kind="const"
      declarations: VariableDeclarator[70,73]
        id: Identifier[70,73] name="foo"
    right: Identifier[89,92] name="bar"
    body: BlockStatement[94,116]
      body: ExpressionStatement[98,114]
        expression: CallExpression[98,114]
          callee: MemberExpression[98,109]
            object: Identifier[98,105] name="console"
            property: Identifier[106,109] name="log"
          arguments: Identifier[110,113] name="foo"
  body[2]: ForOfStatement[118,155]
    left: VariableDeclaration[123,132] kind="const"
      declarations: VariableDeclarator[129,132]
        id: Identifier[129,132] name="foo"
    right: Identifier[148,151] name="bar"
    body: BlockStatement[153,155]
  body[3]: ForOfStatement[157,209]
    left: VariableDeclaration[162,171] kind="const"
      declarations: VariableDeclarator[168,171]
        id: Identifier[168,171] name="foo"
    right: Identifier[187,190] name="bar"
    body: ExpressionStatement[192,209]
      expression: CallExpression[192,208]
        callee: MemberExpression[192,203]
          object: Identifier[192,199] name="console"
          property: Identifier[200,203] name="log"
        arguments: Identifier[204,207] name="foo"
  body[4]: ForOfStatement[211,277]
    left: VariableDeclaration[216,225] kind="const"
      declarations: VariableDeclarator[222,225]
        id: Identifier[222,225] name="foo"
    right: ArrayExpression[241,253]
    body: BlockStatement[255,277]
      body: ExpressionStatement[259,275]
        expression: CallExpression[259,275]
          callee: MemberExpression[259,270]
            object: Identifier[259,266] name="console"
            property: Identifier[267,270] name="log"
          arguments: Identifier[271,274] name="foo"
```

## prints {"mode":"beautify"}: code

```
for (const foo of bar) {
  console.log(foo);
}

for (const foo in bar) {
  console.log(foo);
}

for (const foo of bar) {}

for (const foo of bar) console.log(foo);

for (const foo of []) {
  console.log(foo);
}
```

## prints {"mode":"minify"}: code

```
for(const foo of bar){console.log(foo)}for(const foo in bar){console.log(foo)}for(const foo of bar){}for(const foo of bar)console.log(foo);for(const foo of[]){console.log(foo)}
```

## prints {"mode":"copy"}: code

```
for (const foo //comment
  of bar) {
  console.log(foo)
}

for (const foo //comment
  in bar) {
  console.log(foo)
}

for (const foo //comment
  of bar) {}

for (const foo //comment
  of bar) console.log(foo);

for (const foo //comment
  of [
// bar
  ]) {
  console.log(foo)
}

```
