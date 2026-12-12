## tokenizes: tokens

```
([0,1] {[1,2] name[3,6] name[7,16] ([16,17] )[17,18] {[19,20] return[21,27] num[28,29] }[30,31] ,[31,32] name[33,42] :[42,43] num[44,45] }[46,47] )[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: ExpressionStatement[0,48]
    expression: ObjectExpression[1,47]
      properties[0]: Property[3,31] kind="get"
        key: Identifier[7,16] name="__proto__"
        value: FunctionExpression[16,31]
          body: BlockStatement[19,31]
            body: ReturnStatement[21,29]
              argument: Literal[28,29] value=1 raw="1"
      properties[1]: Property[33,45] kind="init"
        key: Identifier[33,42] name="__proto__"
        value: Literal[44,45] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
(
  {
    get __proto__() {
      return 1;
    },
    __proto__: 2
  }
);
```

## prints {"mode":"minify"}: code

```
({get __proto__(){return 1},__proto__:2});
```

## prints {"mode":"copy"}: code

```
({ get __proto__() { return 1 }, __proto__: 2 })
```
