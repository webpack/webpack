## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] )[18,19] ([19,20] {[20,21] }[21,22] )[22,23] .[23,24] name[24,25] ([25,26] )[26,27] ;[27,28] else[28,32] ([32,33] {[33,34] }[34,35] )[35,36] .[36,37] name[37,38] ([38,39] )[39,40] }[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: FunctionDeclaration[0,41]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="v"
    body: BlockStatement[13,41]
      body: IfStatement[14,40]
        test: Identifier[17,18] name="v"
        consequent: ExpressionStatement[19,28]
          expression: CallExpression[19,27]
            callee: MemberExpression[19,25]
              object: ObjectExpression[20,22]
              property: Identifier[24,25] name="a"
        alternate: ExpressionStatement[32,40]
          expression: CallExpression[32,40]
            callee: MemberExpression[32,38]
              object: ObjectExpression[33,35]
              property: Identifier[37,38] name="a"
```

## prints {"mode":"beautify"}: code

```
function f(v) {
  if (v) ({}).a(); else ({}).a();
}
```

## prints {"mode":"minify"}: code

```
function f(v){if(v)({}).a();else({}).a()}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(v){v?{}.a():{}.a()}
```

## prints {"mode":"copy"}: code

```
function f(v){if(v)({}).a();else({}).a()}
```
