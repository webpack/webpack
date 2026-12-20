## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] num[6,7] :[7,8] num[9,10] ,[10,11] num[12,13] :[13,14] num[15,16] ,[16,17] string[18,21|19,20]="1" :[21,22] num[23,24] }[25,26] ;[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExpressionStatement[0,27]
    expression: AssignmentExpression[0,26] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,26]
        properties[0]: Property[6,10] kind="init"
          key: Literal[6,7] value=1 raw="1"
          value: Literal[9,10] value=1 raw="1"
        properties[1]: Property[12,16] kind="init"
          key: Literal[12,13] value=1 raw="1"
          value: Literal[15,16] value=2 raw="2"
        properties[2]: Property[18,24] kind="init"
          key: Literal[18,21] value="1" raw="'1'"
          value: Literal[23,24] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
x = { 1: 1, 1: 2, 1: 3 };
```

## prints {"mode":"minify"}: code

```
x={1:1,1:2,1:3};
```

## prints {"mode":"copy"}: code

```
x = { 1: 1, 1: 2, '1': 3 };
```
