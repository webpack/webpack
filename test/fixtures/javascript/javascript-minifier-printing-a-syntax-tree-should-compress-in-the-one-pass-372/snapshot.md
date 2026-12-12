## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] try[13,16] {[16,17] name[17,18] ([18,19] )[19,20] }[20,21] catch[21,26] ([26,27] name[27,28] )[28,29] {[29,30] name[30,31] ([31,32] name[32,33] )[33,34] }[34,35] }[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: FunctionDeclaration[0,36]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,36]
      body: TryStatement[13,35]
        block: BlockStatement[16,21]
          body: ExpressionStatement[17,20]
            expression: CallExpression[17,20]
              callee: Identifier[17,18] name="g"
        handler: CatchClause[21,35]
          param: Identifier[27,28] name="r"
          body: BlockStatement[29,35]
            body: ExpressionStatement[30,34]
              expression: CallExpression[30,34]
                callee: Identifier[30,31] name="h"
                arguments: Identifier[32,33] name="r"
```

## prints {"mode":"beautify"}: code

```
function f() {
  try {
    g();
  } catch (r) {
    h(r);
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){try{g()}catch(r){h(r)}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"ecma":2020}: code

```
function f(){try{g()}catch(c){h(c)}}
```

## prints {"mode":"copy"}: code

```
function f(){try{g()}catch(r){h(r)}}
```
