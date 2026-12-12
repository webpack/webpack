## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] name[19,24] ([24,25] )[25,26] ;[26,27] }[28,29] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: FunctionDeclaration[0,29]
    id: Identifier[9,14] name="hello"
    body: BlockStatement[17,29]
      body: ExpressionStatement[19,27]
        expression: CallExpression[19,26]
          callee: Identifier[19,24] name="sayHi"
```

## prints {"mode":"beautify"}: code

```
function hello() {
  sayHi();
}
```

## prints {"mode":"minify"}: code

```
function hello(){sayHi()}
```

## prints {"mode":"copy"}: code

```
function hello() { sayHi(); }

```
