## tokenizes: tokens

```
([0,1] {[1,2] name[2,3] }[3,4] =[5,6] name[7,8] )[8,9] ;[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: AssignmentExpression[1,8] operator="="
      left: ObjectPattern[1,4]
        properties: Property[2,3] shorthand kind="init"
          key: Identifier[2,3] name="a"
          value: Identifier[2,3] name="a"
      right: Identifier[7,8] name="d"
```

## prints {"mode":"beautify"}: code

```
({ a } = d);
```

## prints {"mode":"minify"}: code

```
({a}=d);
```

## prints {"mode":"copy"}: code

```
({a} = d);
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ObjectPattern"],"exit":false,"at":[{"type":"ObjectPattern","do":"insert","args":[{"Field":"properties"},"b: e.f"]}]}}: code

```
({a,b:e.f}=d);
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["ObjectPattern"],"exit":false,"at":[{"type":"ObjectPattern","do":"insert","args":[{"Field":"properties"},"b: e.f"]}]}}: visits

```
ObjectPattern[1,4] !insert
```
