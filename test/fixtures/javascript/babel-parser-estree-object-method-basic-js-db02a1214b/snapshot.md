## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] {[10,11] name[14,17] ([17,18] )[18,19] {[20,21] }[21,22] }[23,24] ;[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: VariableDeclaration[0,25] kind="var"
    declarations: VariableDeclarator[4,24]
      id: Identifier[4,7] name="bar"
      init: ObjectExpression[10,24]
        properties: Property[14,22] method kind="init"
          key: Identifier[14,17] name="foo"
          value: FunctionExpression[17,22]
            body: BlockStatement[20,22]
```

## prints {"mode":"beautify"}: code

```
var bar = {
  foo() {},
};
```

## prints {"mode":"minify"}: code

```
var bar={foo(){}};
```

## prints {"mode":"copy"}: code

```
var bar = {
  foo() {}
};

```
