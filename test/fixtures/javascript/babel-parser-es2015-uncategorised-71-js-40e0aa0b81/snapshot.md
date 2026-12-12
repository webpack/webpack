## tokenizes: tokens

```
var[0,3] {[4,5] name[5,6] :[6,7] name[7,8] }[8,9] =[10,11] {[12,13] }[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,14]
      id: ObjectPattern[4,9]
        properties: Property[5,8] kind="init"
          key: Identifier[5,6] name="a"
          value: Identifier[7,8] name="b"
      init: ObjectExpression[12,14]
```

## prints {"mode":"beautify"}: code

```
var { a: b } = {};
```

## prints {"mode":"minify"}: code

```
var{a:b}={};
```

## prints {"mode":"copy"}: code

```
var {a:b} = {}
```
