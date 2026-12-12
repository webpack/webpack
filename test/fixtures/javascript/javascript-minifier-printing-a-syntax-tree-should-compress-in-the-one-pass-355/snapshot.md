## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] num[3,4] ,[4,5] comment[5,13|7,11|5,7]/* num[13,14] ][14,15] .[15,16] name[16,20] ([20,21] )[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: AssignmentExpression[0,22] operator="="
      left: Identifier[0,1] name="x"
      right: CallExpression[2,22]
        callee: MemberExpression[2,20]
          object: ArrayExpression[2,15]
            elements[0]: Literal[3,4] value=1 raw="1"
            elements[1]: Literal[13,14] value=2 raw="2"
          property: Identifier[16,20] name="join"
```

## prints {"mode":"beautify"}: code

```
x = [1, 2].join();
```

## prints {"mode":"minify"}: code

```
x=[1,2].join();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[1,/*! c */2].join();
```

## prints {"mode":"copy"}: code

```
x=[1,/*! c */2].join()
```
