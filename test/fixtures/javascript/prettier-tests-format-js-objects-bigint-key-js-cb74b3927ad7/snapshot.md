## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] num[5,7]=1n :[7,8] string[9,11|10,10]="" }[11,12] name[13,14] =[15,16] {[17,18] num[18,20]=1n ([20,21] )[21,22] {[23,24] }[24,25] }[25,26] name[27,28] =[29,30] {[31,32] name[32,35] num[36,38]=1n ([38,39] )[39,40] {[41,42] }[42,43] }[43,44] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body[0]: ExpressionStatement[0,12]
    expression: AssignmentExpression[0,12] operator="="
      left: Identifier[0,1] name="a"
      right: ObjectExpression[4,12]
        properties: Property[5,11] kind="init"
          key: Literal[5,7] value=1n raw="1n"
          value: Literal[9,11] raw="\"\""
  body[1]: ExpressionStatement[13,26]
    expression: AssignmentExpression[13,26] operator="="
      left: Identifier[13,14] name="a"
      right: ObjectExpression[17,26]
        properties: Property[18,25] method kind="init"
          key: Literal[18,20] value=1n raw="1n"
          value: FunctionExpression[20,25]
            body: BlockStatement[23,25]
  body[2]: ExpressionStatement[27,44]
    expression: AssignmentExpression[27,44] operator="="
      left: Identifier[27,28] name="a"
      right: ObjectExpression[31,44]
        properties: Property[32,43] kind="get"
          key: Literal[36,38] value=1n raw="1n"
          value: FunctionExpression[38,43]
            body: BlockStatement[41,43]
```

## prints {"mode":"beautify"}: code

```
a = { 1: "" };
a = { 1() {} };
a = { get 1() {} };
```

## prints {"mode":"minify"}: code

```
a={1:""};a={1(){}};a={get 1(){}};
```

## prints {"mode":"copy"}: code

```
a = {1n: ""}
a = {1n() {}}
a = {get 1n() {}}

```
