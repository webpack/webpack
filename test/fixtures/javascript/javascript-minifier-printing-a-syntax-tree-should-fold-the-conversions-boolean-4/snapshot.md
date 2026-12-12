## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,18] ,[18,19] name[19,25] )[25,26] {[26,27] name[27,28] =[28,29] [[29,30] name[30,37] ([37,38] name[38,39] )[39,40] ,[40,41] name[41,47] ([47,48] num[48,49] )[49,50] ][50,51] }[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: FunctionDeclaration[0,52]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,18] name="Boolean"
    params[1]: Identifier[19,25] name="Number"
    body: BlockStatement[26,52]
      body: ExpressionStatement[27,51]
        expression: AssignmentExpression[27,51] operator="="
          left: Identifier[27,28] name="a"
          right: ArrayExpression[29,51]
            elements[0]: CallExpression[30,40]
              callee: Identifier[30,37] name="Boolean"
              arguments: Identifier[38,39] name="b"
            elements[1]: CallExpression[41,50]
              callee: Identifier[41,47] name="Number"
              arguments: Literal[48,49] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(Boolean, Number) {
  a = [Boolean(b), Number(1)];
}
```

## prints {"mode":"minify"}: code

```
function f(Boolean,Number){a=[Boolean(b),Number(1)]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false,"format":{"comments":"some"}}: code

```
function f(Boolean,Number){a=[Boolean(b),Number(1)]}
```

## prints {"mode":"copy"}: code

```
function f(Boolean,Number){a=[Boolean(b),Number(1)]}
```
