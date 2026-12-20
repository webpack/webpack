## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] {[10,11] name[12,17] ([17,18] )[18,19] {[20,21] }[21,22] }[23,24] ;[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: VariableDeclaration[0,25] kind="var"
    declarations: VariableDeclarator[4,24]
      id: Identifier[4,7] name="obj"
      init: ObjectExpression[10,24]
        properties: Property[12,22] method kind="init"
          key: Identifier[12,17] name="async"
          value: FunctionExpression[17,22]
            body: BlockStatement[20,22]
```

## prints {"mode":"beautify"}: code

```
var obj = { async() {} };
```

## prints {"mode":"minify"}: code

```
var obj={async(){}};
```
