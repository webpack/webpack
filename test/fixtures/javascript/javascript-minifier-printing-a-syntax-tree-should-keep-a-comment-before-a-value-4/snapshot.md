## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] return[13,19] new[20,23] comment[24,27|26,27|24,26]// name[28,33] ([33,34] string[34,37|35,36]="x" )[37,38] }[38,39] name[39,46] .[46,47] name[47,50] ([50,51] name[51,52] ([52,53] )[53,54] .[54,55] name[55,62] )[62,63] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body[0]: FunctionDeclaration[0,39]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,39]
      body: ReturnStatement[13,38]
        argument: NewExpression[20,38]
          callee: Identifier[28,33] name="Error"
          arguments: Literal[34,37] value="x" raw="'x'"
  body[1]: ExpressionStatement[39,63]
    expression: CallExpression[39,63]
      callee: MemberExpression[39,50]
        object: Identifier[39,46] name="console"
        property: Identifier[47,50] name="log"
      arguments: MemberExpression[51,62]
        object: CallExpression[51,54]
          callee: Identifier[51,52] name="f"
        property: Identifier[55,62] name="message"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return new Error("x");
}
console.log(f().message);
```

## prints {"mode":"minify"}: code

```
function f(){return new Error("x")}console.log(f().message);
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"}}: code

```
function f(){//c
return Error("x")}console.log(f().message);
```

## prints {"mode":"copy"}: code

```
function f(){return new //c
Error('x')}console.log(f().message)
```
