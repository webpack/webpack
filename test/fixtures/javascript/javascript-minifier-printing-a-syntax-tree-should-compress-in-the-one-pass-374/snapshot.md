## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] try[13,16] {[16,17] name[17,18] ([18,19] )[19,20] }[20,21] catch[21,26] ([26,27] {[27,28] name[28,29] }[29,30] )[30,31] {[31,32] name[32,33] ([33,34] )[34,35] }[35,36] }[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: FunctionDeclaration[0,37]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,37]
      body: TryStatement[13,36]
        block: BlockStatement[16,21]
          body: ExpressionStatement[17,20]
            expression: CallExpression[17,20]
              callee: Identifier[17,18] name="g"
        handler: CatchClause[21,36]
          param: ObjectPattern[27,30]
            properties: Property[28,29] shorthand kind="init"
              key: Identifier[28,29] name="a"
              value: Identifier[28,29] name="a"
          body: BlockStatement[31,36]
            body: ExpressionStatement[32,35]
              expression: CallExpression[32,35]
                callee: Identifier[32,33] name="h"
```

## prints {"mode":"beautify"}: code

```
function f() {
  try {
    g();
  } catch ({ a }) {
    h();
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){try{g()}catch({a}){h()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"ecma":2020}: code

```
function f(){try{g()}catch({a}){h()}}
```

## prints {"mode":"copy"}: code

```
function f(){try{g()}catch({a}){h()}}
```
