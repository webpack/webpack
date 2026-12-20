## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] {[13,14] name[14,15] ([15,16] )[16,17] ;[17,18] string[18,21|19,20]="x" }[21,22] name[22,23] ([23,24] )[24,25] }[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: FunctionDeclaration[0,26]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,26]
      body[0]: BlockStatement[13,22]
        body[0]: ExpressionStatement[14,18]
          expression: CallExpression[14,17]
            callee: Identifier[14,15] name="g"
        body[1]: ExpressionStatement[18,21]
          expression: Literal[18,21] value="x" raw="\"x\""
      body[1]: ExpressionStatement[22,25]
        expression: CallExpression[22,25]
          callee: Identifier[22,23] name="h"
```

## prints {"mode":"beautify"}: code

```
function f() {
  {
    g();
    "x";
  }
  h();
}
```

## prints {"mode":"minify"}: code

```
function f(){{g();"x"}h()}
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":{"toplevel":false}}: code

```
function f(){g();"x";h()}
```

## prints {"mode":"copy"}: code

```
function f(){{g();"x"}h()}
```
