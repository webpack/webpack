## tokenizes: tokens

```
([0,1] {[1,2] name[2,3] :[3,4] name[4,5] ([5,6] )[6,7] }[7,8] )[8,9] .[9,10] name[10,18] ;[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: MemberExpression[0,18]
      object: ObjectExpression[1,8]
        properties: Property[2,7] kind="init"
          key: Identifier[2,3] name="a"
          value: CallExpression[4,7]
            callee: Identifier[4,5] name="f"
      property: Identifier[10,18] name="toString"
```

## prints {"mode":"beautify"}: code

```
({ a: f() }).toString;
```

## prints {"mode":"minify"}: code

```
({a:f()}).toString;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
({a:f()}).toString;
```

## prints {"mode":"copy"}: code

```
({a:f()}).toString;

```
