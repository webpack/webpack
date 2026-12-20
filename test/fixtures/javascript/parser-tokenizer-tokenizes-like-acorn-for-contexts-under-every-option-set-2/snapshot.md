## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] }[5,6] /[7,8] num[9,10] ;[10,11] {[12,13] }[13,14] regexp[15,19|16,18]=/re/ ;[19,20] name[21,22] =[23,24] {[25,26] name[27,28] :[28,29] regexp[30,34|31,33]=/re/ }[35,36] ;[36,37] name[38,39] :[39,40] regexp[41,45|42,44]=/re/ ;[45,46] name[47,48] ?[49,50] {[51,52] }[52,53] :[54,55] regexp[56,60|57,59]=/re/ end=60
```

## parses: tree

```
Program[0,60] sourceType="module"
  body[0]: ExpressionStatement[0,11]
    expression: AssignmentExpression[0,10] operator="="
      left: Identifier[0,1] name="x"
      right: BinaryExpression[4,10] operator="/"
        left: ObjectExpression[4,6]
        right: Literal[9,10] value=1 raw="1"
  body[1]: BlockStatement[12,14]
  body[2]: ExpressionStatement[15,20]
    expression: Literal[15,19] raw="/re/"
  body[3]: ExpressionStatement[21,37]
    expression: AssignmentExpression[21,36] operator="="
      left: Identifier[21,22] name="x"
      right: ObjectExpression[25,36]
        properties: Property[27,34] kind="init"
          key: Identifier[27,28] name="a"
          value: Literal[30,34] raw="/re/"
  body[4]: LabeledStatement[38,46]
    label: Identifier[38,39] name="a"
    body: ExpressionStatement[41,46]
      expression: Literal[41,45] raw="/re/"
  body[5]: ExpressionStatement[47,60]
    expression: ConditionalExpression[47,60]
      test: Identifier[47,48] name="a"
      consequent: ObjectExpression[51,53]
      alternate: Literal[56,60] raw="/re/"
```

## prints {"mode":"beautify"}: code

```
x = {} / 1;
{}
/re/;
x = { a: /re/ };
a: /re/;
a ? {} : /re/;
```

## prints {"mode":"minify"}: code

```
x={}/1;{}/re/;x={a:/re/};a:/re/;a?{}:/re/;
```

## prints {"mode":"copy"}: code

```
x = {} / 1; {} /re/; x = { a: /re/ }; a: /re/; a ? {} : /re/
```
