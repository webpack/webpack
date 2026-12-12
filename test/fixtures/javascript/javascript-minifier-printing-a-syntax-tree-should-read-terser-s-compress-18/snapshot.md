## tokenizes: tokens

```
var[0,3] name[4,7] =[7,8] {[8,9] }[9,10] ;[10,11] name[11,12] ([12,13] name[13,16] .[16,17] name[17,22] )[22,23] ;[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body[0]: VariableDeclaration[0,11] kind="var"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,7] name="env"
      init: ObjectExpression[8,10]
  body[1]: ExpressionStatement[11,24]
    expression: CallExpression[11,23]
      callee: Identifier[11,12] name="g"
      arguments: MemberExpression[13,22]
        object: Identifier[13,16] name="env"
        property: Identifier[17,22] name="DEBUG"
```

## prints {"mode":"beautify"}: code

```
var env = {};
g(env.DEBUG);
```

## prints {"mode":"minify"}: code

```
var env={};g(env.DEBUG);
```

## prints {"mode":"minify","compress":{"global_defs":{"process.env.NODE_ENV":"production","env.DEBUG":0}},"mangle":false}: code

```
var env={};g(env.DEBUG);
```

## prints {"mode":"copy"}: code

```
var env={};g(env.DEBUG);
```
