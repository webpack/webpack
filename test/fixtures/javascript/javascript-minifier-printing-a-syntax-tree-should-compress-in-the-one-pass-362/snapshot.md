## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] name[14,15] =[15,16] name[16,17] +/-[17,18] num[18,19] ;[19,20] name[20,21] ([21,22] name[22,23] )[23,24] }[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: FunctionDeclaration[0,25]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,25]
      body[0]: ExpressionStatement[14,20]
        expression: AssignmentExpression[14,19] operator="="
          left: Identifier[14,15] name="x"
          right: BinaryExpression[16,19] operator="+"
            left: Identifier[16,17] name="x"
            right: Literal[18,19] value=1 raw="1"
      body[1]: ExpressionStatement[20,24]
        expression: CallExpression[20,24]
          callee: Identifier[20,21] name="g"
          arguments: Identifier[22,23] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(x) {
  x = x + 1;
  g(x);
}
```

## prints {"mode":"minify"}: code

```
function f(x){x=x+1;g(x)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(x){g(x+1)}
```

## prints {"mode":"copy"}: code

```
function f(x){x=x+1;g(x)}
```
