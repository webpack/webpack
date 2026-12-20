## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] name[11,12] ([12,13] name[13,14] )[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="let"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: Literal[8,9] value=1 raw="1"
  body[1]: ExpressionStatement[11,15]
    expression: CallExpression[11,15]
      callee: Identifier[11,12] name="f"
      arguments: Identifier[13,14] name="a"
```

## prints {"mode":"beautify"}: code

```
let a = 1;
f(a);
```

## prints {"mode":"minify"}: code

```
let a=1;f(a);
```

## prints {"mode":"copy"}: code

```
let a = 1; f(a)
```
