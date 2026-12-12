## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] {[10,11] import[12,18] ([18,19] name[19,20] )[20,21] {[22,23] return[24,30] name[31,32] ;[32,33] }[34,35] }[36,37] ;[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: VariableDeclaration[0,38] kind="const"
    declarations: VariableDeclarator[6,37]
      id: Identifier[6,7] name="o"
      init: ObjectExpression[10,37]
        properties: Property[12,35] method kind="init"
          key: Identifier[12,18] name="import"
          value: FunctionExpression[18,35]
            params: Identifier[19,20] name="x"
            body: BlockStatement[22,35]
              body: ReturnStatement[24,33]
                argument: Identifier[31,32] name="x"
```

## prints {"mode":"beautify"}: code

```
const o =
  {
    import(x) {
      return x;
    }
  };
```

## prints {"mode":"minify"}: code

```
const o={import(x){return x}};
```

## prints {"mode":"copy"}: code

```
const o = { import(x) { return x; } };
```
