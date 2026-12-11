## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] function[12,20] name[21,23] ([23,24] )[24,25] {[26,27] name[28,33] ([33,34] )[34,35] }[36,37] ;[37,38] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: VariableDeclaration[0,38] kind="var"
    declarations: VariableDeclarator[4,37]
      id: Identifier[4,9] name="hello"
      init: FunctionExpression[12,37]
        id: Identifier[21,23] name="hi"
        body: BlockStatement[26,37]
          body: ExpressionStatement[28,35]
            expression: CallExpression[28,35]
              callee: Identifier[28,33] name="sayHi"
```

## prints {"mode":"beautify"}: code

```
var hello =
  function hi() {
    sayHi();
  };
```

## prints {"mode":"minify"}: code

```
var hello=function hi(){sayHi()};
```

## prints {"mode":"copy"}: code

```
var hello = function hi() { sayHi() };

```
