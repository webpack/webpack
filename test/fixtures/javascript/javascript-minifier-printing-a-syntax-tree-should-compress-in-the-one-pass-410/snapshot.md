## tokenizes: tokens

```
name[0,1] =[1,2] {[2,3] }[3,4] end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: AssignmentExpression[0,4] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[2,4]
```

## prints {"mode":"beautify"}: code

```
x = {};
```

## prints {"mode":"minify"}: code

```
x={};
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x={};
```

## prints {"mode":"copy"}: code

```
x={}
```
