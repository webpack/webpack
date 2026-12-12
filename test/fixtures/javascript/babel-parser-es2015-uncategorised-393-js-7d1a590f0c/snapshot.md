## tokenizes: tokens

```
([0,1] {[1,2] name[2,5] =[6,7] {[8,9] }[9,10] }[10,11] )[11,12] =>[13,15] name[16,19] ;[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: ArrowFunctionExpression[0,19] expression
      params: ObjectPattern[1,11]
        properties: Property[2,10] shorthand kind="init"
          key: Identifier[2,5] name="set"
          value: AssignmentPattern[2,10]
            left: Identifier[2,5] name="set"
            right: ObjectExpression[8,10]
      body: Identifier[16,19] name="set"
```

## prints {"mode":"beautify"}: code

```
({ set = {} }) => set;
```

## prints {"mode":"minify"}: code

```
({set={}})=>set;
```

## prints {"mode":"copy"}: code

```
({set = {}}) => set;

```
