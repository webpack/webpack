## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] ([7,8] {[8,9] name[9,10] :[10,11] name[12,13] }[13,14] =[15,16] {[17,18] }[18,19] )[19,20] ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: ExpressionStatement[7,21]
    expression: AssignmentExpression[8,19] operator="="
      left: ObjectPattern[8,14]
        properties: Property[9,13] kind="init"
          key: Identifier[9,10] name="b"
          value: Identifier[12,13] name="a"
      right: ObjectExpression[17,19]
```

## prints {"mode":"beautify"}: code

```
let a;
({ b: a } = {});
```

## prints {"mode":"minify"}: code

```
let a;({b:a}={});
```

## prints {"mode":"copy"}: code

```
let a; ({b: a} = {});
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [4,5] <- 12#1
```
