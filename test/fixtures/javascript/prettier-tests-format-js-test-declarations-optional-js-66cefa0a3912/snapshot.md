## tokenizes: tokens

```
name[0,8] ?.[8,10] ([10,11] string[11,108|12,107]="some string some string some string some string some string some string some string some string" ,[108,109] ([110,111] name[111,115] )[115,116] =>[117,119] {[120,121] }[121,122] )[122,123] end=124
```

## parses: tree

```
Program[0,124] sourceType="module"
  body: ExpressionStatement[0,123]
    expression: ChainExpression[0,123]
      expression: CallExpression[0,123] optional
        callee: Identifier[0,8] name="describe"
        arguments[0]: Literal[11,108] value="some string some string some string some string some string some string some string some string" raw="\"some string some string some string some string some string some string some string some string\""
        arguments[1]: ArrowFunctionExpression[110,122]
          params: Identifier[111,115] name="done"
          body: BlockStatement[120,122]
```

## prints {"mode":"beautify"}: code

```
describe?.(
  "some string some string some string some string some string some string some string some string",
  (done) => {}
);
```

## prints {"mode":"minify"}: code

```
describe?.("some string some string some string some string some string some string some string some string",done=>{});
```

## prints {"mode":"copy"}: code

```
describe?.("some string some string some string some string some string some string some string some string", (done) => {})

```
