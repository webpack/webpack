## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] if[6,8] :[8,9] num[10,11] ,[11,12] class[13,18] :[18,19] num[20,21] ,[21,22] function[23,31] :[31,32] num[33,34] }[35,36] ;[36,37] name[38,39] .[39,40] if[40,42] ;[42,43] name[44,45] .[45,46] class[46,51] ;[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body[0]: ExpressionStatement[0,37]
    expression: AssignmentExpression[0,36] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,36]
        properties[0]: Property[6,11] kind="init"
          key: Identifier[6,8] name="if"
          value: Literal[10,11] value=1 raw="1"
        properties[1]: Property[13,21] kind="init"
          key: Identifier[13,18] name="class"
          value: Literal[20,21] value=2 raw="2"
        properties[2]: Property[23,34] kind="init"
          key: Identifier[23,31] name="function"
          value: Literal[33,34] value=3 raw="3"
  body[1]: ExpressionStatement[38,43]
    expression: MemberExpression[38,42]
      object: Identifier[38,39] name="x"
      property: Identifier[40,42] name="if"
  body[2]: ExpressionStatement[44,52]
    expression: MemberExpression[44,51]
      object: Identifier[44,45] name="x"
      property: Identifier[46,51] name="class"
```

## prints {"mode":"beautify"}: code

```
x = { if: 1, class: 2, function: 3 };
x.if;
x.class;
```

## prints {"mode":"minify"}: code

```
x={if:1,class:2,function:3};x.if;x.class;
```

## prints {"mode":"copy"}: code

```
x = { if: 1, class: 2, function: 3 }; x.if; x.class;
```
