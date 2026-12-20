## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[27,30] ([30,31] )[31,32] ;[32,33] name[46,49] ([49,50] )[50,51] ;[51,52] return[65,71] name[72,75] ([75,76] )[76,77] ;[77,78] }[87,88] function[97,105] name[106,107] ([107,108] )[108,109] {[110,111] name[124,127] ([127,128] )[128,129] ;[129,130] name[143,146] ([146,147] )[147,148] ;[148,149] throw[162,167] new[168,171] name[172,177] ([177,178] )[178,179] ;[179,180] }[189,190] end=191
```

## parses: tree

```
Program[0,191] sourceType="module"
  body[0]: FunctionDeclaration[0,88]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,88]
      body[0]: ExpressionStatement[27,33]
        expression: CallExpression[27,32]
          callee: Identifier[27,30] name="foo"
      body[1]: ExpressionStatement[46,52]
        expression: CallExpression[46,51]
          callee: Identifier[46,49] name="bar"
      body[2]: ReturnStatement[65,78]
        argument: CallExpression[72,77]
          callee: Identifier[72,75] name="baz"
  body[1]: FunctionDeclaration[97,190]
    id: Identifier[106,107] name="g"
    body: BlockStatement[110,190]
      body[0]: ExpressionStatement[124,130]
        expression: CallExpression[124,129]
          callee: Identifier[124,127] name="foo"
      body[1]: ExpressionStatement[143,149]
        expression: CallExpression[143,148]
          callee: Identifier[143,146] name="bar"
      body[2]: ThrowStatement[162,180]
        argument: NewExpression[168,179]
          callee: Identifier[172,177] name="Error"
```

## prints {"mode":"beautify"}: code

```
function f() {
  foo();
  bar();
  return baz();
}
function g() {
  foo();
  bar();
  throw new Error();
}
```

## prints {"mode":"minify"}: code

```
function f(){foo();bar();return baz()}function g(){foo();bar();throw new Error}
```

## prints {"mode":"minify","compress":{"defaults":false,"sequences":true},"mangle":false}: code

```
function f(){return foo(),bar(),baz()}function g(){throw foo(),bar(),Error()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){return foo(),bar(),baz()}function g(){throw foo(),bar(),Error()}
```

## prints {"mode":"copy"}: code

```
function f() {
            foo();
            bar();
            return baz();
        }
        function g() {
            foo();
            bar();
            throw new Error();
        }

```
