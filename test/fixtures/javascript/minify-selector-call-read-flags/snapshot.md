## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] const[16,21] name[22,36] =[37,38] name[39,42] =>[43,45] name[46,50] =>[51,53] name[54,58] [[58,59] name[59,62] ][62,63] ;[63,64] const[66,71] name[72,80] =[81,82] name[83,97] ([97,98] string[98,105|99,104]="value" )[105,106] ;[106,107] name[109,116] .[116,117] name[117,120] ([120,121] name[121,129] ([129,130] {[130,131] name[132,137] :[137,138] num[139,142] }[143,144] )[144,145] )[145,146] ;[146,147] }[148,149] name[150,151] ([151,152] )[152,153] ;[153,154] name[155,156] ([156,157] )[157,158] ;[158,159] end=160
```

## parses: tree

```
Program[0,160] sourceType="module"
  body[0]: FunctionDeclaration[0,149]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,149]
      body[0]: VariableDeclaration[16,64] kind="const"
        declarations: VariableDeclarator[22,63]
          id: Identifier[22,36] name="createSelector"
          init: ArrowFunctionExpression[39,63] expression
            params: Identifier[39,42] name="key"
            body: ArrowFunctionExpression[46,63] expression
              params: Identifier[46,50] name="data"
              body: MemberExpression[54,63] computed
                object: Identifier[54,58] name="data"
                property: Identifier[59,62] name="key"
      body[1]: VariableDeclaration[66,107] kind="const"
        declarations: VariableDeclarator[72,106]
          id: Identifier[72,80] name="selector"
          init: CallExpression[83,106]
            callee: Identifier[83,97] name="createSelector"
            arguments: Literal[98,105] value="value" raw="\"value\""
      body[2]: ExpressionStatement[109,147]
        expression: CallExpression[109,146]
          callee: MemberExpression[109,120]
            object: Identifier[109,116] name="console"
            property: Identifier[117,120] name="log"
          arguments: CallExpression[121,145]
            callee: Identifier[121,129] name="selector"
            arguments: ObjectExpression[130,144]
              properties: Property[132,142] kind="init"
                key: Identifier[132,137] name="value"
                value: Literal[139,142] value=100 raw="100"
  body[1]: ExpressionStatement[150,154]
    expression: CallExpression[150,153]
      callee: Identifier[150,151] name="f"
  body[2]: ExpressionStatement[155,159]
    expression: CallExpression[155,158]
      callee: Identifier[155,156] name="f"
```

## prints {"mode":"beautify"}: code

```
function f() {
  const createSelector = (key) => (data) => data[key];
  const selector = createSelector("value");
  console.log(selector({ value: 100 }));
}
f();
f();
```

## prints {"mode":"minify"}: code

```
function f(){const createSelector=key=>data=>data[key];const selector=createSelector("value");console.log(selector({value:100}))}f();f();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function f(){console.log(100)}f();f();
```

## prints {"mode":"minify","compress":{"toplevel":true}}: code

```
function f(){console.log(100)}f();f();
```

## prints {"mode":"copy"}: code

```
function f() {
 const createSelector = key => data => data[key];
 const selector = createSelector("value");
 console.log(selector({ value: 100 }));
}
f();
f();

```
