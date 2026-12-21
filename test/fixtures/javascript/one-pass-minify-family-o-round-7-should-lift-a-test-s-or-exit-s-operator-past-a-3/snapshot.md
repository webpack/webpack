## tokenizes: tokens

```
function[0,8] *[8,9] name[9,10] ([10,11] )[11,12] {[12,13] if[13,15] ([15,16] !/~[16,17] ([17,18] name[18,19] ([19,20] )[20,21] ,[21,22] name[22,27] )[27,28] )[28,29] name[29,30] ([30,31] )[31,32] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: FunctionDeclaration[0,33] generator
    id: Identifier[9,10] name="g"
    body: BlockStatement[12,33]
      body: IfStatement[13,32]
        test: UnaryExpression[16,28] prefix operator="!"
          argument: SequenceExpression[18,27]
            expressions[0]: CallExpression[18,21]
              callee: Identifier[18,19] name="a"
            expressions[1]: YieldExpression[22,27]
        consequent: ExpressionStatement[29,32]
          expression: CallExpression[29,32]
            callee: Identifier[29,30] name="c"
```

## prints {"mode":"beautify"}: code

```
function* g() {
  if (!(a(), yield)) c();
}
```

## prints {"mode":"minify"}: code

```
function*g(){if(!(a(),yield))c()}
```

## prints {"mode":"copy"}: code

```
function*g(){if(!(a(),yield))c()}
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
function*g(){(a(),yield)||c()}
```
