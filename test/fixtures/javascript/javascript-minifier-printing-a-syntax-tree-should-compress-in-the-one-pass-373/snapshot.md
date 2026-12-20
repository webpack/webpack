## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] try[13,16] {[16,17] name[17,18] ([18,19] )[19,20] }[20,21] catch[21,26] ([26,27] name[27,28] )[28,29] {[29,30] name[30,34] ([34,35] string[35,41|36,40]="h(r)" )[41,42] }[42,43] }[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: FunctionDeclaration[0,44]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,44]
      body: TryStatement[13,43]
        block: BlockStatement[16,21]
          body: ExpressionStatement[17,20]
            expression: CallExpression[17,20]
              callee: Identifier[17,18] name="g"
        handler: CatchClause[21,43]
          param: Identifier[27,28] name="r"
          body: BlockStatement[29,43]
            body: ExpressionStatement[30,42]
              expression: CallExpression[30,42]
                callee: Identifier[30,34] name="eval"
                arguments: Literal[35,41] value="h(r)" raw="\"h(r)\""
```

## prints {"mode":"beautify"}: code

```
function f() {
  try {
    g();
  } catch (r) {
    eval("h(r)");
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){try{g()}catch(r){eval("h(r)")}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"ecma":2020}: code

```
function f(){try{g()}catch(r){eval(`h(r)`)}}
```

## prints {"mode":"copy"}: code

```
function f(){try{g()}catch(r){eval("h(r)")}}
```
