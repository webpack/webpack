## tokenizes: tokens

```
name[0,1] =[2,3] regexp[4,8|5,6|7,8]=/a/s end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: AssignmentExpression[0,8] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,8] raw="/a/s"
```

## prints {"mode":"beautify"}: code

```
x = /a/s;
```

## prints {"mode":"minify"}: code

```
x=/a/s;
```

## parses {"entry":"parse","options":{"ecmaVersion":6}}: estree

```
throws: Invalid regular expression flag (1:5)
```

## parses {"entry":"parse","options":{"ecmaVersion":2018}}: estree

```
Program[0,8](body=[ExpressionStatement[0,8](expression=AssignmentExpression[0,8](operator="=" left=Identifier[0,1](name="x") right=Literal[4,8](raw="/a/s" regex={"pattern":"a","flags":"s"})))] sourceType="script")
```

## prints {"mode":"copy"}: code

```
x = /a/s
```
