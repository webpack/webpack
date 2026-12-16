## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,14] ([14,15] )[15,16] ;[16,17] name[17,18] ([18,19] )[19,20] ;[20,21] throw[21,26] name[27,32] ([32,33] )[33,34] }[34,35] name[35,38] .[38,39] name[39,40] =[40,41] name[41,42] ;[42,43] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body[0]: FunctionDeclaration[0,35]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,35]
      body[0]: ExpressionStatement[13,17]
        expression: CallExpression[13,16]
          callee: Identifier[13,14] name="a"
      body[1]: ExpressionStatement[17,21]
        expression: CallExpression[17,20]
          callee: Identifier[17,18] name="b"
      body[2]: ThrowStatement[21,34]
        argument: CallExpression[27,34]
          callee: Identifier[27,32] name="value"
  body[1]: ExpressionStatement[35,43]
    expression: AssignmentExpression[35,42] operator="="
      left: MemberExpression[35,40]
        object: Identifier[35,38] name="out"
        property: Identifier[39,40] name="f"
      right: Identifier[41,42] name="f"
```

## prints {"mode":"beautify"}: code

```
function f() {
  a();
  b();
  throw value();
}
out.f = f;
```

## prints {"mode":"minify"}: code

```
function f(){a();b();throw value()}out.f=f;
```

## prints {"mode":"minify","mangle":false,"compress":{"sequences":false}}: code

```
function f(){a();b();throw value()}out.f=f;
```

## prints {"mode":"copy"}: code

```
function f(){a();b();throw value()}out.f=f;

```
