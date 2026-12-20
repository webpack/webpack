## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] ([8,9] name[9,16] =[17,18] {[19,20] }[20,21] )[21,22] =>[23,25] name[26,33] ;[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: VariableDeclaration[0,34] kind="var"
    declarations: VariableDeclarator[4,33]
      id: Identifier[4,5] name="a"
      init: ArrowFunctionExpression[8,33] expression
        params: AssignmentPattern[9,21]
          left: Identifier[9,16] name="options"
          right: ObjectExpression[19,21]
        body: Identifier[26,33] name="options"
```

## prints {"mode":"beautify"}: code

```
var a = (options = {}) => options;
```

## prints {"mode":"minify"}: code

```
var a=(options={})=>options;
```

## prints {"mode":"copy"}: code

```
var a = (options = {}) => options;

```
