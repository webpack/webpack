## tokenizes: tokens

```
comment[0,8|2,6|0,2]/* num[8,9] ,[9,10] void[10,14] {[14,15] name[15,16] :[16,17] name[17,18] ([18,19] )[19,20] }[20,21] .[21,22] name[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[8,23]
    expression: SequenceExpression[8,23]
      expressions[0]: Literal[8,9] value=1 raw="1"
      expressions[1]: UnaryExpression[10,23] prefix operator="void"
        argument: MemberExpression[14,23]
          object: ObjectExpression[14,21]
            properties: Property[15,20] kind="init"
              key: Identifier[15,16] name="a"
              value: CallExpression[17,20]
                callee: Identifier[17,18] name="g"
          property: Identifier[22,23] name="b"
```

## prints {"mode":"beautify"}: code

```
1, void { a: g() }.b;
```

## prints {"mode":"minify"}: code

```
1,void{a:g()}.b;
```

## prints {"mode":"copy"}: code

```
/*! c */1,void{a:g()}.b
```
