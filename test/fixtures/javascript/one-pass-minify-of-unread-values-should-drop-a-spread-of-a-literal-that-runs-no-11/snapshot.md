## tokenizes: tokens

```
([0,1] {[1,2] name[2,3] :[3,4] name[4,5] ([5,6] )[6,7] ,[7,8] ...[8,11] {[11,12] name[12,13] :[13,14] name[14,15] ([15,16] )[16,17] ,[17,18] ...[18,21] {[21,22] name[22,23] :[23,24] name[24,25] ([25,26] )[26,27] }[27,28] }[28,29] ,[29,30] ...[30,33] null[33,37] }[37,38] )[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ExpressionStatement[0,39]
    expression: ObjectExpression[1,38]
      properties[0]: Property[2,7] kind="init"
        key: Identifier[2,3] name="a"
        value: CallExpression[4,7]
          callee: Identifier[4,5] name="f"
      properties[1]: SpreadElement[8,29]
        argument: ObjectExpression[11,29]
          properties[0]: Property[12,17] kind="init"
            key: Identifier[12,13] name="b"
            value: CallExpression[14,17]
              callee: Identifier[14,15] name="g"
          properties[1]: SpreadElement[18,28]
            argument: ObjectExpression[21,28]
              properties: Property[22,27] kind="init"
                key: Identifier[22,23] name="c"
                value: CallExpression[24,27]
                  callee: Identifier[24,25] name="h"
      properties[2]: SpreadElement[30,37]
        argument: Literal[33,37] raw="null"
```

## prints {"mode":"beautify"}: code

```
({ a: f(), ...{ b: g(), ...{ c: h() } }, ...null });
```

## prints {"mode":"minify"}: code

```
({a:f(),...{b:g(),...{c:h()}},...null});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
f(),g(),h();
```

## prints {"mode":"copy"}: code

```
({a:f(),...{b:g(),...{c:h()}},...null})
```
