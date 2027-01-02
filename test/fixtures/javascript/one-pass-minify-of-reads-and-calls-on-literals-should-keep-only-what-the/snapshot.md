## tokenizes: tokens

```
([0,1] {[1,2] [[2,3] name[3,4] ][4,5] :[5,6] name[6,7] ([7,8] )[8,9] ,[9,10] [[10,11] name[11,12] ([12,13] )[13,14] ][14,15] :[15,16] num[16,17] ,[17,18] name[18,21] [[21,22] name[22,23] ([23,24] )[24,25] ][25,26] ([26,27] )[27,28] {[28,29] }[29,30] ,[30,31] name[31,34] name[35,36] ([36,37] name[37,38] )[38,39] {[39,40] }[40,41] ,[41,42] name[42,43] :[43,44] name[44,45] ([45,46] )[46,47] }[47,48] )[48,49] ;[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: ExpressionStatement[0,50]
    expression: ObjectExpression[1,48]
      properties[0]: Property[2,9] computed kind="init"
        key: Identifier[3,4] name="a"
        value: CallExpression[6,9]
          callee: Identifier[6,7] name="x"
      properties[1]: Property[10,17] computed kind="init"
        key: CallExpression[11,14]
          callee: Identifier[11,12] name="b"
        value: Literal[16,17] value=1 raw="1"
      properties[2]: Property[18,30] computed kind="get"
        key: CallExpression[22,25]
          callee: Identifier[22,23] name="c"
        value: FunctionExpression[26,30]
          body: BlockStatement[28,30]
      properties[3]: Property[31,41] kind="set"
        key: Identifier[35,36] name="d"
        value: FunctionExpression[36,41]
          params: Identifier[37,38] name="v"
          body: BlockStatement[39,41]
      properties[4]: Property[42,47] kind="init"
        key: Identifier[42,43] name="e"
        value: CallExpression[44,47]
          callee: Identifier[44,45] name="f"
```

## prints {"mode":"beautify"}: code

```
({ [a]: x(), [b()]: 1, get [c()]() {}, set d(v) {}, e: f() });
```

## prints {"mode":"minify"}: code

```
({[a]:x(),[b()]:1,get[c()](){},set d(v){},e:f()});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
({[a]:x(),[b()]:1,get[c()](){},set d(v){},e:f()});
```

## prints {"mode":"minify","compress":{"pure_conversions":false},"mangle":false}: code

```
({[a]:x(),[b()]:1,get[c()](){},set d(v){},e:f()});
```

## prints {"mode":"copy"}: code

```
({[a]:x(),[b()]:1,get[c()](){},set d(v){},e:f()});
```
