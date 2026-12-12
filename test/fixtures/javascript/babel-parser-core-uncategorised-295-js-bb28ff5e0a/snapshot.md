## tokenizes: tokens

```
var[0,3] name[4,6] =[7,8] function[9,17] ([18,19] ...[19,22] name[22,23] )[23,24] {[25,26] name[27,32] ([32,33] )[33,34] }[35,36] ;[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: VariableDeclaration[0,37] kind="var"
    declarations: VariableDeclarator[4,36]
      id: Identifier[4,6] name="hi"
      init: FunctionExpression[9,36]
        params: RestElement[19,23]
          argument: Identifier[22,23] name="r"
        body: BlockStatement[25,36]
          body: ExpressionStatement[27,34]
            expression: CallExpression[27,34]
              callee: Identifier[27,32] name="sayHi"
```

## prints {"mode":"beautify"}: code

```
var hi =
  function(...r) {
    sayHi();
  };
```

## prints {"mode":"minify"}: code

```
var hi=function(...r){sayHi()};
```

## prints {"mode":"copy"}: code

```
var hi = function (...r) { sayHi() };
```
