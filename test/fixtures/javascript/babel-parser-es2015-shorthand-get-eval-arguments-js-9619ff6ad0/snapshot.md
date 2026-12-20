## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] ([8,9] {[9,10] name[11,14] ,[14,15] name[16,20] ,[20,21] name[22,31] }[32,33] )[33,34] ;[34,35] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: VariableDeclaration[0,35] kind="var"
    declarations: VariableDeclarator[4,34]
      id: Identifier[4,5] name="x"
      init: ObjectExpression[9,33]
        properties[0]: Property[11,14] shorthand kind="init"
          key: Identifier[11,14] name="get"
          value: Identifier[11,14] name="get"
        properties[1]: Property[16,20] shorthand kind="init"
          key: Identifier[16,20] name="eval"
          value: Identifier[16,20] name="eval"
        properties[2]: Property[22,31] shorthand kind="init"
          key: Identifier[22,31] name="arguments"
          value: Identifier[22,31] name="arguments"
```

## prints {"mode":"beautify"}: code

```
var x = { get: get, eval: eval, arguments: arguments };
```

## prints {"mode":"minify"}: code

```
var x={get:get,eval:eval,arguments:arguments};
```

## prints {"mode":"copy"}: code

```
var x = ({ get, eval, arguments });

```
