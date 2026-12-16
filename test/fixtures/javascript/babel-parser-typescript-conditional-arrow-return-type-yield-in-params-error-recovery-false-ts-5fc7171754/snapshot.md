## tokenizes: tokens

```
function[0,8] *[8,9] name[10,11] ([11,12] )[12,13] {[14,15] name[16,17] ?[18,19] name[20,21] ?[22,23] ([24,25] name[25,26] =[27,28] name[29,34] )[34,35] :[36,37] name[38,39] =>[40,42] name[43,44] :[45,46] name[47,48] }[49,50] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body: FunctionDeclaration[0,50] generator
    id: Identifier[10,11] name="g"
    body: BlockStatement[14,50]
      body: ExpressionStatement[16,48]
        expression: ConditionalExpression[16,48]
          test: Identifier[16,17] name="a"
          consequent: ConditionalExpression[20,44]
            test: Identifier[20,21] name="b"
            consequent: AssignmentExpression[25,34] operator="="
              left: Identifier[25,26] name="x"
              right: YieldExpression[29,34]
            alternate: ArrowFunctionExpression[38,44] expression
              params: Identifier[38,39] name="c"
              body: Identifier[43,44] name="d"
          alternate: Identifier[47,48] name="e"
```

## prints {"mode":"beautify"}: code

```
function* g() {
  a ? b ? x = yield : (c) => d : e;
}
```

## prints {"mode":"minify"}: code

```
function*g(){a?b?x=yield:c=>d:e}
```

## prints {"mode":"copy"}: code

```
function* g() { a ? b ? (x = yield) : c => d : e }

```
