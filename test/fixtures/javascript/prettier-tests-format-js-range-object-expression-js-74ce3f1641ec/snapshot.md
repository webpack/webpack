## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] {[10,11] name[11,12] :[12,13] num[13,14] ,[14,15] name[16,17] :[17,18] num[18,19] }[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: VariableDeclaration[0,20] kind="const"
    declarations: VariableDeclarator[6,20]
      id: Identifier[6,7] name="y"
      init: ObjectExpression[10,20]
        properties[0]: Property[11,14] kind="init"
          key: Identifier[11,12] name="a"
          value: Literal[13,14] value=1 raw="1"
        properties[1]: Property[16,19] kind="init"
          key: Identifier[16,17] name="b"
          value: Literal[18,19] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
const y = { a: 1, b: 2 };
```

## prints {"mode":"minify"}: code

```
const y={a:1,b:2};
```

## prints {"mode":"copy"}: code

```
const y = {a:1, b:2}

```
