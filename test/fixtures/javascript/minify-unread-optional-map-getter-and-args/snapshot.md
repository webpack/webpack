## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] name[19,22] name[23,32] ;[32,33] return[36,42] ([43,44] name[44,53] =[54,55] name[56,64] .[64,65] name[65,71] )[71,72] ==/!=/===/!==[73,75] null[76,80] ?[85,86] void[87,91] num[92,93] :[98,99] name[100,109] ([109,110] name[110,118] ([118,119] )[119,120] ,[120,121] name[122,131] ([131,132] )[132,133] )[133,134] ;[134,135] }[136,137] name[138,141] ([141,142] )[142,143] ;[143,144] end=145
```

## parses: tree

```
Program[0,145] sourceType="module"
  body[0]: FunctionDeclaration[0,137]
    id: Identifier[9,12] name="foo"
    body: BlockStatement[15,137]
      body[0]: VariableDeclaration[19,33] kind="let"
        declarations: VariableDeclarator[23,32]
          id: Identifier[23,32] name="temporary"
      body[1]: ReturnStatement[36,135]
        argument: ConditionalExpression[43,134]
          test: BinaryExpression[43,80] operator="=="
            left: AssignmentExpression[44,71] operator="="
              left: Identifier[44,53] name="temporary"
              right: MemberExpression[56,71]
                object: Identifier[56,64] name="receiver"
                property: Identifier[65,71] name="getter"
            right: Literal[76,80] raw="null"
          consequent: UnaryExpression[87,93] prefix operator="void"
            argument: Literal[92,93] value=0 raw="0"
          alternate: CallExpression[100,134]
            callee: Identifier[100,109] name="temporary"
            arguments[0]: CallExpression[110,120]
              callee: Identifier[110,118] name="firstArg"
            arguments[1]: CallExpression[122,133]
              callee: Identifier[122,131] name="secondArg"
  body[1]: ExpressionStatement[138,144]
    expression: CallExpression[138,143]
      callee: Identifier[138,141] name="foo"
```

## prints {"mode":"beautify"}: code

```
function foo() {
  let temporary;
  return (temporary = receiver.getter) == null ? void 0 : temporary(
    firstArg(),
    secondArg()
  );
}
foo();
```

## prints {"mode":"minify"}: code

```
function foo(){let temporary;return(temporary=receiver.getter)==null?void 0:temporary(firstArg(),secondArg())}foo();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function foo(){return(0,receiver.getter)?.(firstArg(),secondArg())}foo();
```

## prints {"mode":"copy"}: code

```
function foo() {
  let temporary;
  return (temporary = receiver.getter) == null
    ? void 0
    : temporary(firstArg(), secondArg());
}
foo();

```

## prints {"mode":"minify","ecma":2020,"module":false,"compress":{},"mangle":false,"map":true}: code

```
function foo(){return(0,receiver.getter)?.(firstArg(),secondArg())}foo();
```

## prints {"mode":"minify","ecma":2020,"module":false,"compress":{},"mangle":false,"map":true}: map

```
1:0 function  <- 1:0
1:9 foo(){ <- 1:9 foo
1:15 return <- 3:2
1:21 (0, <- 3:9
1:24 receiver.getter)?. <- 3:22 receiver
1:42 ( <- 5:6
1:43 firstArg(), <- 5:16 firstArg
1:54 secondArg())} <- 5:28 secondArg
1:67 foo(); <- 7:0 foo
```
