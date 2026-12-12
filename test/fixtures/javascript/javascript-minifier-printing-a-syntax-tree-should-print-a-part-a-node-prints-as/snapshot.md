## tokenizes: tokens

```
name[0,1] ,[1,2] void[2,6] {[6,7] name[7,8] :[8,9] name[9,10] ([10,11] )[11,12] }[12,13] .[13,14] name[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: SequenceExpression[0,15]
      expressions[0]: Identifier[0,1] name="x"
      expressions[1]: UnaryExpression[2,15] prefix operator="void"
        argument: MemberExpression[6,15]
          object: ObjectExpression[6,13]
            properties: Property[7,12] kind="init"
              key: Identifier[7,8] name="a"
              value: CallExpression[9,12]
                callee: Identifier[9,10] name="g"
          property: Identifier[14,15] name="b"
```

## prints {"mode":"beautify"}: code

```
x, void { a: g() }.b;
```

## prints {"mode":"minify"}: code

```
x,void{a:g()}.b;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
x,void g();
```

## prints {"mode":"copy"}: code

```
x,void{a:g()}.b
```
