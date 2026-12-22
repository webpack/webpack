## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] name[7,8] .[8,9] name[9,12] =[13,14] num[15,16] ;[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: ExpressionStatement[7,17]
    expression: AssignmentExpression[7,16] operator="="
      left: MemberExpression[7,12]
        object: Identifier[7,8] name="a"
        property: Identifier[9,12] name="foo"
      right: Literal[15,16] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
let a;
a.foo = 0;
```

## prints {"mode":"minify"}: code

```
let a;a.foo=0;
```

## prints {"mode":"copy"}: code

```
let a; a.foo = 0;
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [4,5] <- 7#1
```
