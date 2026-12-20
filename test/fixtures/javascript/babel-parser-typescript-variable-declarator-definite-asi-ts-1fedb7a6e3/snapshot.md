## tokenizes: tokens

```
name[0,3] name[4,5] !/~[6,7] function[7,15] ([15,16] )[16,17] {[18,19] }[19,20] ;[20,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body[0]: VariableDeclaration[0,5] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="x"
  body[1]: ExpressionStatement[6,21]
    expression: UnaryExpression[6,20] prefix operator="!"
      argument: FunctionExpression[7,20]
        body: BlockStatement[18,20]
```

## prints {"mode":"beautify"}: code

```
let x;
!function () {};
```

## prints {"mode":"minify"}: code

```
let x;!function(){};
```

## prints {"mode":"copy"}: code

```
let x
!function() {};

```
