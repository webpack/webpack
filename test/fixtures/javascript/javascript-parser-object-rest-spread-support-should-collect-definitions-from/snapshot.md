## tokenizes: tokens

```
const[0,5] {[6,7] name[8,9] ,[9,10] ...[11,14] name[14,18] }[19,20] =[21,22] {[23,24] name[25,26] :[26,27] num[28,29] ,[29,30] name[31,32] :[32,33] num[34,35] }[36,37] ;[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: VariableDeclaration[0,38] kind="const"
    declarations: VariableDeclarator[6,37]
      id: ObjectPattern[6,20]
        properties[0]: Property[8,9] shorthand kind="init"
          key: Identifier[8,9] name="a"
          value: Identifier[8,9] name="a"
        properties[1]: RestElement[11,18]
          argument: Identifier[14,18] name="rest"
      init: ObjectExpression[23,37]
        properties[0]: Property[25,29] kind="init"
          key: Identifier[25,26] name="a"
          value: Literal[28,29] value=1 raw="1"
        properties[1]: Property[31,35] kind="init"
          key: Identifier[31,32] name="b"
          value: Literal[34,35] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
const { a, ...rest } = { a: 1, b: 2 };
```

## prints {"mode":"minify"}: code

```
const{a,...rest}={a:1,b:2};
```
