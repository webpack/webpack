## tokenizes: tokens

```
([0,1] {[1,2] name[2,3] :[3,4] name[4,5] ([5,6] )[6,7] }[7,8] )[8,9] .[9,10] name[10,11] ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: MemberExpression[0,11]
      object: ObjectExpression[1,8]
        properties: Property[2,7] kind="init"
          key: Identifier[2,3] name="a"
          value: CallExpression[4,7]
            callee: Identifier[4,5] name="g"
      property: Identifier[10,11] name="a"
```

## prints {"mode":"beautify"}: code

```
({ a: g() }).a;
```

## prints {"mode":"minify"}: code

```
({a:g()}).a;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
({a:g()}).a;
```

## prints {"mode":"copy"}: code

```
({a:g()}).a;
```
