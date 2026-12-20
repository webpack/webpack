## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[21,22] ?[23,24] name[25,26] ?[27,28] ([29,30] name[30,31] =[32,33] name[34,39] name[40,41] )[41,42] :[43,44] name[45,46] =>[47,49] name[50,51] :[52,53] name[54,55] }[56,57] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body: FunctionDeclaration[0,57] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,57]
      body: ExpressionStatement[21,55]
        expression: ConditionalExpression[21,55]
          test: Identifier[21,22] name="a"
          consequent: ConditionalExpression[25,51]
            test: Identifier[25,26] name="b"
            consequent: AssignmentExpression[30,41] operator="="
              left: Identifier[30,31] name="x"
              right: AwaitExpression[34,41]
                argument: Identifier[40,41] name="y"
            alternate: ArrowFunctionExpression[45,51] expression
              params: Identifier[45,46] name="c"
              body: Identifier[50,51] name="d"
          alternate: Identifier[54,55] name="e"
```

## prints {"mode":"beautify"}: code

```
async function f() {
  a ? b ? x = await y : (c) => d : e;
}
```

## prints {"mode":"minify"}: code

```
async function f(){a?b?x=await y:c=>d:e}
```

## prints {"mode":"copy"}: code

```
async function f() { a ? b ? (x = await y) : c => d : e }

```
