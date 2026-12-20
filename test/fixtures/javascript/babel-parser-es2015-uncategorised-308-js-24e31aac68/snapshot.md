## tokenizes: tokens

```
([0,1] {[1,2] name[2,3] =[4,5] num[6,7] }[7,8] )[8,9] =>[10,12] name[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: ArrowFunctionExpression[0,14] expression
      params: ObjectPattern[1,8]
        properties: Property[2,7] shorthand kind="init"
          key: Identifier[2,3] name="x"
          value: AssignmentPattern[2,7]
            left: Identifier[2,3] name="x"
            right: Literal[6,7] value=0 raw="0"
      body: Identifier[13,14] name="x"
```

## prints {"mode":"beautify"}: code

```
({ x = 0 }) => x;
```

## prints {"mode":"minify"}: code

```
({x=0})=>x;
```

## prints {"mode":"copy"}: code

```
({x = 0}) => x
```
