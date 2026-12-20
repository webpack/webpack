## tokenizes: tokens

```
if[0,2] ([2,3] {[3,4] name[4,5] ([5,6] )[6,7] {[7,8] }[8,9] }[9,10] ?.[10,12] name[12,13] ([13,14] )[14,15] )[15,16] name[16,17] ([17,18] )[18,19] ;[19,20] else[20,24] name[25,26] ([26,27] )[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: IfStatement[0,28]
    test: ChainExpression[3,15]
      expression: CallExpression[3,15]
        callee: MemberExpression[3,13] optional
          object: ObjectExpression[3,10]
            properties: Property[4,9] method kind="init"
              key: Identifier[4,5] name="m"
              value: FunctionExpression[5,9]
                body: BlockStatement[7,9]
          property: Identifier[12,13] name="m"
    consequent: ExpressionStatement[16,20]
      expression: CallExpression[16,19]
        callee: Identifier[16,17] name="a"
    alternate: ExpressionStatement[25,28]
      expression: CallExpression[25,28]
        callee: Identifier[25,26] name="b"
```

## prints {"mode":"beautify"}: code

```
if ({ m() {} }?.m()) a(); else b();
```

## prints {"mode":"minify"}: code

```
if({m(){}}?.m())a();else b();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
({m(){}}).m()?a():b();
```

## prints {"mode":"copy"}: code

```
if({m(){}}?.m())a();else b()
```
