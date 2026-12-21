## tokenizes: tokens

```
name[0,7] .[7,8] name[8,9] .[9,10] name[10,11] .[11,12] name[12,13] ([13,14] )[14,15] ;[15,16] name[17,24] .[24,25] name[25,28] .[28,29] name[29,30] .[30,31] name[31,32] ([32,33] name[33,34] ([34,35] )[35,36] )[36,37] ;[37,38] function[39,47] name[48,51] ([51,52] name[52,55] )[55,56] {[57,58] name[59,66] [[66,67] name[67,70] ][70,71] .[71,72] name[72,73] .[73,74] name[74,75] ([75,76] )[76,77] ;[77,78] }[79,80] end=81
```

## parses: tree

```
Program[0,81] sourceType="module"
  body[0]: ExpressionStatement[0,16]
    expression: CallExpression[0,15]
      callee: MemberExpression[0,13]
        object: MemberExpression[0,11]
          object: MemberExpression[0,9]
            object: Identifier[0,7] name="console"
            property: Identifier[8,9] name="a"
          property: Identifier[10,11] name="b"
        property: Identifier[12,13] name="c"
  body[1]: ExpressionStatement[17,38]
    expression: CallExpression[17,37]
      callee: MemberExpression[17,32]
        object: MemberExpression[17,30]
          object: MemberExpression[17,28]
            object: Identifier[17,24] name="console"
            property: Identifier[25,28] name="log"
          property: Identifier[29,30] name="x"
        property: Identifier[31,32] name="y"
      arguments: CallExpression[33,36]
        callee: Identifier[33,34] name="g"
  body[2]: FunctionDeclaration[39,80]
    id: Identifier[48,51] name="run"
    params: Identifier[52,55] name="log"
    body: BlockStatement[57,80]
      body: ExpressionStatement[59,78]
        expression: CallExpression[59,77]
          callee: MemberExpression[59,75]
            object: MemberExpression[59,73]
              object: MemberExpression[59,71] computed
                object: Identifier[59,66] name="console"
                property: Identifier[67,70] name="log"
              property: Identifier[72,73] name="b"
            property: Identifier[74,75] name="c"
```

## prints {"mode":"beautify"}: code

```
console.a.b.c();
console.log.x.y(g());
function run(log) {
  console[log].b.c();
}
```

## prints {"mode":"minify"}: code

```
console.a.b.c();console.log.x.y(g());function run(log){console[log].b.c()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.a.b.c(),console.log.x.y(g());function run(log){console[log].b.c()}
```

## prints {"mode":"minify","compress":{"keep_infinity":true},"mangle":false}: code

```
console.a.b.c(),console.log.x.y(g());function run(log){console[log].b.c()}
```

## prints {"mode":"copy"}: code

```
console.a.b.c();
console.log.x.y(g());
function run(log) { console[log].b.c(); }

```

## prints {"mode":"minify","compress":{"drop_console":["log"]},"mangle":false}: code

```
console.a.b.c();function run(log){console[log].b.c()}
```
