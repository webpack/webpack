## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] function[6,14] :[14,15] regexp[16,20|17,19]=/re/ ,[20,21] class[22,27] :[27,28] num[29,30] }[31,32] /[33,34] num[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ExpressionStatement[0,36]
    expression: AssignmentExpression[0,36] operator="="
      left: Identifier[0,1] name="x"
      right: BinaryExpression[4,36] operator="/"
        left: ObjectExpression[4,32]
          properties[0]: Property[6,20] kind="init"
            key: Identifier[6,14] name="function"
            value: Literal[16,20] raw="/re/"
          properties[1]: Property[22,30] kind="init"
            key: Identifier[22,27] name="class"
            value: Literal[29,30] value=1 raw="1"
        right: Literal[35,36] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
x = { function: /re/, class: 1 } / 2;
```

## prints {"mode":"minify"}: code

```
x={function:/re/,class:1}/2;
```

## prints {"mode":"copy"}: code

```
x = { function: /re/, class: 1 } / 2
```
