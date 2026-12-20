## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,14] ([14,15] )[15,16] ;[16,17] comment[17,22|19,20|17,19]/* return[22,28] name[29,30] }[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: FunctionDeclaration[0,31]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,31]
      body[0]: ExpressionStatement[13,17]
        expression: CallExpression[13,16]
          callee: Identifier[13,14] name="a"
      body[1]: ReturnStatement[22,30]
        argument: Identifier[29,30] name="b"
```

## prints {"mode":"beautify"}: code

```
function f() {
  a();
  return b;
}
```

## prints {"mode":"minify"}: code

```
function f(){a();return b}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"format":{"comments":"all"}}: code

```
function f(){a();/*c*/return b}
```

## prints {"mode":"copy"}: code

```
function f(){a();/*c*/return b}
```
