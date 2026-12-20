## tokenizes: tokens

```
name[1,6] function[7,15] *[16,17] name[18,19] ([19,20] )[20,21] {[22,23] name[28,33] *[33,34] name[35,36] ([36,37] )[37,38] ;[38,39] }[40,41] class[43,48] name[49,50] {[51,52] name[57,62] *[63,64] name[65,66] ([66,67] )[67,68] {[69,70] name[79,84] *[84,85] name[86,87] ([87,88] )[88,89] ;[89,90] }[95,96] }[97,98] end=99
```

## parses: tree

```
Program[0,99] sourceType="module"
  body[0]: FunctionDeclaration[1,41] generator async
    id: Identifier[18,19] name="a"
    body: BlockStatement[22,41]
      body: ExpressionStatement[28,39]
        expression: YieldExpression[28,38] delegate
          argument: CallExpression[35,38]
            callee: Identifier[35,36] name="b"
  body[1]: ClassDeclaration[43,98]
    id: Identifier[49,50] name="X"
    body: ClassBody[51,98]
      body: MethodDefinition[57,96] kind="method"
        key: Identifier[65,66] name="b"
        value: FunctionExpression[66,96] generator async
          body: BlockStatement[69,96]
            body: ExpressionStatement[79,90]
              expression: YieldExpression[79,89] delegate
                argument: CallExpression[86,89]
                  callee: Identifier[86,87] name="a"
```

## prints {"mode":"beautify"}: code

```
async function* a() {
  yield* b();
}

class X {
  async* b() {
    yield* a();
  }
}
```

## prints {"mode":"minify"}: code

```
async function*a(){yield*b()}class X{async*b(){yield*a()}}
```

## prints {"mode":"copy"}: code

```

async function * a() {
    yield* b();
}

class X {
    async * b() {
        yield* a();
    }
}

```
