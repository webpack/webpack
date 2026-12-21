## tokenizes: tokens

```
const[0,5] name[6,11] =[12,13] ([14,15] name[15,20] ,[20,21] name[22,30] )[30,31] =>[32,34] name[35,43] ([43,44] )[44,45] ;[45,46] name[47,52] ([52,53] string[53,60|54,59]="outer" ,[60,61] ([62,63] )[63,64] =>[65,67] {[68,69] name[71,78] .[78,79] name[79,82] ([82,83] {[83,84] name[85,90] :[90,91] name[92,97] ([97,98] string[98,105|99,104]="inner" ,[105,106] ([107,108] )[108,109] =>[110,112] name[113,117] .[117,118] name[118,121] ([121,122] +/-[122,123] num[123,124] )[124,125] )[125,126] }[127,128] )[128,129] ;[129,130] }[131,132] )[132,133] ;[133,134] end=135
```

## parses: tree

```
Program[0,135] sourceType="module"
  body[0]: VariableDeclaration[0,46] kind="const"
    declarations: VariableDeclarator[6,45]
      id: Identifier[6,11] name="trace"
      init: ArrowFunctionExpression[14,45] expression
        params[0]: Identifier[15,20] name="label"
        params[1]: Identifier[22,30] name="callback"
        body: CallExpression[35,45]
          callee: Identifier[35,43] name="callback"
  body[1]: ExpressionStatement[47,134]
    expression: CallExpression[47,133]
      callee: Identifier[47,52] name="trace"
      arguments[0]: Literal[53,60] value="outer" raw="\"outer\""
      arguments[1]: ArrowFunctionExpression[62,132]
        body: BlockStatement[68,132]
          body: ExpressionStatement[71,130]
            expression: CallExpression[71,129]
              callee: MemberExpression[71,82]
                object: Identifier[71,78] name="console"
                property: Identifier[79,82] name="log"
              arguments: ObjectExpression[83,128]
                properties: Property[85,126] kind="init"
                  key: Identifier[85,90] name="value"
                  value: CallExpression[92,126]
                    callee: Identifier[92,97] name="trace"
                    arguments[0]: Literal[98,105] value="inner" raw="\"inner\""
                    arguments[1]: ArrowFunctionExpression[107,125] expression
                      body: CallExpression[113,125]
                        callee: MemberExpression[113,121]
                          object: Identifier[113,117] name="Math"
                          property: Identifier[118,121] name="abs"
                        arguments: UnaryExpression[122,124] prefix operator="-"
                          argument: Literal[123,124] value=7 raw="7"
```

## prints {"mode":"beautify"}: code

```
const trace = (label, callback) => callback();
trace("outer", () => {
  console.log({ value: trace("inner", () => Math.abs(-7)) });
});
```

## prints {"mode":"minify"}: code

```
const trace=(label,callback)=>callback();trace("outer",()=>{console.log({value:trace("inner",()=>Math.abs(-7))})});
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log({value:7});
```

## prints {"mode":"copy"}: code

```
const trace = (label, callback) => callback();
trace("outer", () => {
	console.log({ value: trace("inner", () => Math.abs(-7)) });
});

```
