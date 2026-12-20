## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,7] :[7,8] {[9,10] }[10,11] /[12,13] num[14,15] }[16,17] ;[17,18] name[19,24] :[24,25] {[26,27] }[27,28] regexp[29,33|30,32]=/re/ end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body[0]: ExpressionStatement[0,18]
    expression: AssignmentExpression[0,17] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,17]
        properties: Property[6,15] kind="init"
          key: Identifier[6,7] name="a"
          value: BinaryExpression[9,15] operator="/"
            left: ObjectExpression[9,11]
            right: Literal[14,15] value=2 raw="2"
  body[1]: LabeledStatement[19,28]
    label: Identifier[19,24] name="label"
    body: BlockStatement[26,28]
  body[2]: ExpressionStatement[29,33]
    expression: Literal[29,33] raw="/re/"
```

## prints {"mode":"beautify"}: code

```
x = { a: {} / 2 };
label: {}
/re/;
```

## prints {"mode":"minify"}: code

```
x={a:{}/2};label:{}/re/;
```

## prints {"mode":"copy"}: code

```
x = { a: {} / 2 }; label: {} /re/
```
