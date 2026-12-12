## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] {[10,11] name[14,15] ([15,16] )[16,17] {[18,19] comment[24,28|26,28|24,26]// name[33,34] ([34,35] )[35,36] ;[36,37] }[40,41] ,[41,42] }[43,44] ;[44,45] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: VariableDeclaration[0,45] kind="const"
    declarations: VariableDeclarator[6,44]
      id: Identifier[6,7] name="o"
      init: ObjectExpression[10,44]
        properties: Property[14,41] method kind="init"
          key: Identifier[14,15] name="m"
          value: FunctionExpression[15,41]
            body: BlockStatement[18,41]
              body: ExpressionStatement[33,37]
                expression: CallExpression[33,36]
                  callee: Identifier[33,34] name="a"
```

## prints {"mode":"beautify"}: code

```
const o =
  {
    m() {
      a();
    }
  };
```

## prints {"mode":"minify"}: code

```
const o={m(){a()}};
```

## prints {"mode":"copy"}: code

```
const o = {
  m() {
    // c
    a();
  },
};

```
