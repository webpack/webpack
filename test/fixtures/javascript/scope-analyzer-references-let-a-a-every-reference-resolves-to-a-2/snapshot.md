## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] ([7,8] {[8,9] name[9,10] }[10,11] =[12,13] {[14,15] }[15,16] )[16,17] ;[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: ExpressionStatement[7,18]
    expression: AssignmentExpression[8,16] operator="="
      left: ObjectPattern[8,11]
        properties: Property[9,10] shorthand kind="init"
          key: Identifier[9,10] name="a"
          value: Identifier[9,10] name="a"
      right: ObjectExpression[14,16]
```

## prints {"mode":"beautify"}: code

```
let a;
({ a } = {});
```

## prints {"mode":"minify"}: code

```
let a;({a}={});
```

## prints {"mode":"copy"}: code

```
let a; ({a} = {});
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [4,5] <- 9#1
shorthands: 9
```
