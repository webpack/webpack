## tokenizes: tokens

```
num[0,1] ,[1,2] {[2,3] name[3,4] :[4,5] name[5,6] ([6,7] )[7,8] }[8,9] .[9,10] name[10,11] ==/!=/===/!==[11,13] name[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: SequenceExpression[0,14]
      expressions[0]: Literal[0,1] value=1 raw="1"
      expressions[1]: BinaryExpression[2,14] operator="=="
        left: MemberExpression[2,11]
          object: ObjectExpression[2,9]
            properties: Property[3,8] kind="init"
              key: Identifier[3,4] name="a"
              value: CallExpression[5,8]
                callee: Identifier[5,6] name="g"
          property: Identifier[10,11] name="b"
        right: Identifier[13,14] name="x"
```

## prints {"mode":"beautify"}: code

```
1, { a: g() }.b == x;
```

## prints {"mode":"minify"}: code

```
1,{a:g()}.b==x;
```

## prints {"mode":"copy"}: code

```
1,{a:g()}.b==x
```
