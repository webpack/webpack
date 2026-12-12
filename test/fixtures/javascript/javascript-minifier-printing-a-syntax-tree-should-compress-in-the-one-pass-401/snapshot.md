## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] {[13,14] class[14,19] name[20,21] {[21,22] }[22,23] name[23,24] ([24,25] name[25,26] )[26,27] }[27,28] }[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: FunctionDeclaration[0,29]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,29]
      body: BlockStatement[13,28]
        body[0]: ClassDeclaration[14,23]
          id: Identifier[20,21] name="y"
          body: ClassBody[21,23]
        body[1]: ExpressionStatement[23,27]
          expression: CallExpression[23,27]
            callee: Identifier[23,24] name="h"
            arguments: Identifier[25,26] name="y"
```

## prints {"mode":"beautify"}: code

```
function f() {
  {
    class y {}
    h(y);
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){{class y{}h(y)}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){h(class{})}
```

## prints {"mode":"copy"}: code

```
function f(){{class y{}h(y)}}
```
