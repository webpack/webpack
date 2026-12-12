## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,16] ,[16,17] name[18,19] )[19,20] {[21,22] name[23,28] ([28,29] )[29,30] ;[30,31] }[32,33] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: FunctionDeclaration[0,33]
    id: Identifier[9,14] name="hello"
    params[0]: Identifier[15,16] name="a"
    params[1]: Identifier[18,19] name="b"
    body: BlockStatement[21,33]
      body: ExpressionStatement[23,31]
        expression: CallExpression[23,30]
          callee: Identifier[23,28] name="sayHi"
```

## prints {"mode":"beautify"}: code

```
function hello(a, b) {
  sayHi();
}
```

## prints {"mode":"minify"}: code

```
function hello(a,b){sayHi()}
```

## prints {"mode":"copy"}: code

```
function hello(a, b) { sayHi(); }

```
