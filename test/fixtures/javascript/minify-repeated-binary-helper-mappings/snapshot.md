## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] )[21,22] {[22,23] return[23,29] num[30,33] /[33,34] name[34,39] }[39,40] name[40,47] .[47,48] name[48,51] ([51,52] name[52,58] ([58,59] name[59,60] )[60,61] ,[61,62] name[62,68] ([68,69] name[69,70] )[70,71] )[71,72] ;[72,73] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body[0]: FunctionDeclaration[0,40]
    id: Identifier[9,15] name="divide"
    params: Identifier[16,21] name="value"
    body: BlockStatement[22,40]
      body: ReturnStatement[23,39]
        argument: BinaryExpression[30,39] operator="/"
          left: Literal[30,33] value=300 raw="300"
          right: Identifier[34,39] name="value"
  body[1]: ExpressionStatement[40,73]
    expression: CallExpression[40,72]
      callee: MemberExpression[40,51]
        object: Identifier[40,47] name="console"
        property: Identifier[48,51] name="log"
      arguments[0]: CallExpression[52,61]
        callee: Identifier[52,58] name="divide"
        arguments: Identifier[59,60] name="a"
      arguments[1]: CallExpression[62,71]
        callee: Identifier[62,68] name="divide"
        arguments: Identifier[69,70] name="b"
```

## prints {"mode":"beautify"}: code

```
function divide(value) {
  return 300 / value;
}
console.log(divide(a), divide(b));
```

## prints {"mode":"minify"}: code

```
function divide(value){return 300/value}console.log(divide(a),divide(b));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":true}: code

```
console.log(300/a,300/b);
```

## prints {"mode":"copy"}: code

```
function divide(value){return 300/value}console.log(divide(a),divide(b));

```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":true,"map":true}: code

```
console.log(300/a,300/b);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":true,"map":true}: map

```
1:0 console.log( <- 1:40 console
1:12 300/ <- 1:30
1:16 a, <- 1:59 a
1:18 300/ <- 1:30
1:22 b); <- 1:69 b
```
