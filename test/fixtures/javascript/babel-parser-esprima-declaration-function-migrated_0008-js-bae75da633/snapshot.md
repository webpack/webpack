## tokenizes: tokens

```
var[0,3] name[4,6] =[7,8] function[9,17] ([17,18] )[18,19] {[20,21] name[22,27] ([27,28] )[28,29] }[30,31] ;[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: VariableDeclaration[0,32] kind="var"
    declarations: VariableDeclarator[4,31]
      id: Identifier[4,6] name="hi"
      init: FunctionExpression[9,31]
        body: BlockStatement[20,31]
          body: ExpressionStatement[22,29]
            expression: CallExpression[22,29]
              callee: Identifier[22,27] name="sayHi"
```

## prints {"mode":"beautify"}: code

```
var hi =
  function() {
    sayHi();
  };
```

## prints {"mode":"minify"}: code

```
var hi=function(){sayHi()};
```

## prints {"mode":"copy"}: code

```
var hi = function() { sayHi() };

```
