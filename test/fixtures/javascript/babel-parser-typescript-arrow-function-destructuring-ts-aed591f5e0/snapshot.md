## tokenizes: tokens

```
([0,1] {[1,2] name[3,4] =[5,6] num[7,8] }[9,10] )[10,11] =>[12,14] num[15,16] ;[16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: ArrowFunctionExpression[0,16] expression
      params: ObjectPattern[1,10]
        properties: Property[3,8] shorthand kind="init"
          key: Identifier[3,4] name="a"
          value: AssignmentPattern[3,8]
            left: Identifier[3,4] name="a"
            right: Literal[7,8] value=0 raw="0"
      body: Literal[15,16] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
({ a = 0 }) => 0;
```

## prints {"mode":"minify"}: code

```
({a=0})=>0;
```

## prints {"mode":"copy"}: code

```
({ a = 0 }) => 0;

```
