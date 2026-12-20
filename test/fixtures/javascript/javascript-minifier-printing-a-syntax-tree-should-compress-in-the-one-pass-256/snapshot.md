## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] )[18,19] return[19,25] ;[25,26] name[26,27] ([27,28] )[28,29] ;[29,30] name[30,31] ([31,32] )[32,33] }[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: FunctionDeclaration[0,34]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,34]
      body[0]: IfStatement[14,26]
        test: Identifier[17,18] name="a"
        consequent: ReturnStatement[19,26]
      body[1]: ExpressionStatement[26,30]
        expression: CallExpression[26,29]
          callee: Identifier[26,27] name="g"
      body[2]: ExpressionStatement[30,33]
        expression: CallExpression[30,33]
          callee: Identifier[30,31] name="h"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  if (a) return;
  g();
  h();
}
```

## prints {"mode":"minify"}: code

```
function f(a){if(a)return;g();h()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(f){f||(g(),h())}
```

## prints {"mode":"copy"}: code

```
function f(a){if(a)return;g();h()}
```
