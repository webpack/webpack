## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] {[10,11] name[12,17] *[18,19] name[19,20] ([20,21] )[21,22] {[23,24] name[25,30] name[31,32] ;[32,33] name[34,39] name[40,41] ;[41,42] }[43,44] }[45,46] ;[46,47] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: VariableDeclaration[0,47] kind="const"
    declarations: VariableDeclarator[6,46]
      id: Identifier[6,7] name="o"
      init: ObjectExpression[10,46]
        properties: Property[12,44] method kind="init"
          key: Identifier[19,20] name="m"
          value: FunctionExpression[20,44] generator async
            body: BlockStatement[23,44]
              body[0]: ExpressionStatement[25,33]
                expression: AwaitExpression[25,32]
                  argument: Identifier[31,32] name="a"
              body[1]: ExpressionStatement[34,42]
                expression: YieldExpression[34,41]
                  argument: Identifier[40,41] name="b"
```

## prints {"mode":"beautify"}: code

```
const o =
  {
    async* m() {
      await a;
      yield b;
    }
  };
```

## prints {"mode":"minify"}: code

```
const o={async*m(){await a;yield b}};
```

## prints {"mode":"copy"}: code

```
const o = { async *m() { await a; yield b; } };
```
