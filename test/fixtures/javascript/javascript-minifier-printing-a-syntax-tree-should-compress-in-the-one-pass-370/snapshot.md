## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] name[14,15] =[15,16] name[16,17] &&[17,19] num[19,20] ;[20,21] name[21,22] ([22,23] name[23,24] )[24,25] }[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: FunctionDeclaration[0,26]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,26]
      body[0]: ExpressionStatement[14,21]
        expression: AssignmentExpression[14,20] operator="="
          left: Identifier[14,15] name="x"
          right: LogicalExpression[16,20] operator="&&"
            left: Identifier[16,17] name="x"
            right: Literal[19,20] value=1 raw="1"
      body[1]: ExpressionStatement[21,25]
        expression: CallExpression[21,25]
          callee: Identifier[21,22] name="h"
          arguments: Identifier[23,24] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(x) {
  x = x && 1;
  h(x);
}
```

## prints {"mode":"minify"}: code

```
function f(x){x=x&&1;h(x)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(x){h(x&&1)}
```

## prints {"mode":"copy"}: code

```
function f(x){x=x&&1;h(x)}
```
