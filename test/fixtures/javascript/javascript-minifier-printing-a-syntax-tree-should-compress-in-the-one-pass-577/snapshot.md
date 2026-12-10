## tokenizes: tokens

```
with[0,4] ([4,5] name[5,6] )[6,7] name[7,8] =[8,9] name[9,10] ==/!=/===/!==[10,12] null[12,16] ?[16,17] name[17,18] :[18,19] name[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="script"
  body: WithStatement[0,20]
    object: Identifier[5,6] name="o"
    body: ExpressionStatement[7,20]
      expression: AssignmentExpression[7,20] operator="="
        left: Identifier[7,8] name="x"
        right: ConditionalExpression[9,20]
          test: BinaryExpression[9,16] operator="!="
            left: Identifier[9,10] name="a"
            right: Literal[12,16] raw="null"
          consequent: Identifier[17,18] name="a"
          alternate: Identifier[19,20] name="b"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:0)
```

## prints {"mode":"minify","compress":{"toplevel":false,"ecma":2020},"mangle":{"toplevel":false},"ecma":2020}: code

```
with(o)x=a!=null?a:b;
```
