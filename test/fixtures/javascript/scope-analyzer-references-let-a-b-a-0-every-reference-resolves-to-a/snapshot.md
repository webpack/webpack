## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] ([7,8] {[8,9] name[9,10] :[10,11] name[12,13] =[14,15] num[16,17] }[17,18] =[19,20] {[21,22] }[22,23] )[23,24] ;[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: ExpressionStatement[7,25]
    expression: AssignmentExpression[8,23] operator="="
      left: ObjectPattern[8,18]
        properties: Property[9,17] kind="init"
          key: Identifier[9,10] name="b"
          value: AssignmentPattern[12,17]
            left: Identifier[12,13] name="a"
            right: Literal[16,17] value=0 raw="0"
      right: ObjectExpression[21,23]
```

## prints {"mode":"beautify"}: code

```
let a;
({ b: a = 0 } = {});
```

## prints {"mode":"minify"}: code

```
let a;({b:a=0}={});
```

## prints {"mode":"copy"}: code

```
let a; ({b: a = 0} = {});
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [4,5] <- 12#1 12#1
```
