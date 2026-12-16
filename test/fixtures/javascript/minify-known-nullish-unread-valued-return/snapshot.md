## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] return[13,19] ([20,21] void[21,25] name[26,29] )[29,30] ??[31,33] ([34,35] name[35,39] ==/!=/===/!==[40,43] name[44,48] )[48,49] }[49,50] name[50,57] .[57,58] name[58,61] ([61,62] name[62,63] ([63,64] )[64,65] )[65,66] ;[66,67] end=68
```

## parses: tree

```
Program[0,68] sourceType="module"
  body[0]: FunctionDeclaration[0,50]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,50]
      body: ReturnStatement[13,49]
        argument: LogicalExpression[20,49] operator="??"
          left: UnaryExpression[21,29] prefix operator="void"
            argument: Identifier[26,29] name="foo"
          right: BinaryExpression[35,48] operator="!=="
            left: Identifier[35,39] name="bar1"
            right: Identifier[44,48] name="bar2"
  body[1]: ExpressionStatement[50,67]
    expression: CallExpression[50,66]
      callee: MemberExpression[50,61]
        object: Identifier[50,57] name="console"
        property: Identifier[58,61] name="log"
      arguments: CallExpression[62,65]
        callee: Identifier[62,63] name="f"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return void foo ?? bar1 !== bar2;
}
console.log(f());
```

## prints {"mode":"minify"}: code

```
function f(){return void foo??bar1!==bar2}console.log(f());
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
function f(){return foo,bar1!==bar2}console.log(f());
```

## prints {"mode":"copy"}: code

```
function f(){return (void foo) ?? (bar1 !== bar2)}console.log(f());

```
