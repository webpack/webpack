## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] num[19,22] ;[22,23] var[23,26] name[27,28] =[28,29] num[29,30] ;[30,31] name[31,32] =[32,33] name[33,34] &&[34,36] ([36,37] name[37,38] =[38,39] num[39,40] )[40,41] ;[41,42] return[42,48] name[49,50] }[50,51] name[51,58] .[58,59] name[59,62] ([62,63] name[63,64] ([64,65] )[65,66] )[66,67] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body[0]: FunctionDeclaration[0,51]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,51]
      body[0]: VariableDeclaration[13,23] kind="var"
        declarations: VariableDeclarator[17,22]
          id: Identifier[17,18] name="x"
          init: Literal[19,22] value=123 raw="123"
      body[1]: VariableDeclaration[23,31] kind="var"
        declarations: VariableDeclarator[27,30]
          id: Identifier[27,28] name="z"
          init: Literal[29,30] value=0 raw="0"
      body[2]: ExpressionStatement[31,42]
        expression: AssignmentExpression[31,41] operator="="
          left: Identifier[31,32] name="z"
          right: LogicalExpression[33,41] operator="&&"
            left: Identifier[33,34] name="x"
            right: AssignmentExpression[37,40] operator="="
              left: Identifier[37,38] name="z"
              right: Literal[39,40] value=2 raw="2"
      body[3]: ReturnStatement[42,50]
        argument: Identifier[49,50] name="z"
  body[1]: ExpressionStatement[51,67]
    expression: CallExpression[51,67]
      callee: MemberExpression[51,62]
        object: Identifier[51,58] name="console"
        property: Identifier[59,62] name="log"
      arguments: CallExpression[63,66]
        callee: Identifier[63,64] name="f"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var x = 123;
  var z = 0;
  z = x && (z = 2);
  return z;
}
console.log(f());
```

## prints {"mode":"minify"}: code

```
function f(){var x=123;var z=0;z=x&&(z=2);return z}console.log(f());
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":false}: code

```
function f(){return 2}console.log(f());
```

## prints {"mode":"copy"}: code

```
function f(){var x=123;var z=0;z=x&&(z=2);return z}console.log(f())
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true}: code

```
console.log(2);
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"cleanedScalars"}}: code

```
console.log(2);
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"cleanedScalars"}}: check

```
{"profiles":80,"actualScript":40,"actualModule":40,"recovered":true}
```
