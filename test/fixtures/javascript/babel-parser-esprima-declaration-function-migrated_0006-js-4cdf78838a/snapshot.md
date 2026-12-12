## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,16] )[16,17] {[18,19] name[20,25] ([25,26] )[26,27] ;[27,28] }[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: FunctionDeclaration[0,30]
    id: Identifier[9,14] name="hello"
    params: Identifier[15,16] name="a"
    body: BlockStatement[18,30]
      body: ExpressionStatement[20,28]
        expression: CallExpression[20,27]
          callee: Identifier[20,25] name="sayHi"
```

## prints {"mode":"beautify"}: code

```
function hello(a) {
  sayHi();
}
```

## prints {"mode":"minify"}: code

```
function hello(a){sayHi()}
```

## prints {"mode":"copy"}: code

```
function hello(a) { sayHi(); }

```
