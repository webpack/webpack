## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,14] ([14,15] )[15,16] ;[16,17] name[17,18] ([18,19] )[19,20] ;[20,21] throw[21,26] name[27,30] .[30,31] name[31,36] }[36,37] name[37,40] .[40,41] name[41,42] =[42,43] name[43,44] ;[44,45] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body[0]: FunctionDeclaration[0,37]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,37]
      body[0]: ExpressionStatement[13,17]
        expression: CallExpression[13,16]
          callee: Identifier[13,14] name="a"
      body[1]: ExpressionStatement[17,21]
        expression: CallExpression[17,20]
          callee: Identifier[17,18] name="b"
      body[2]: ThrowStatement[21,36]
        argument: MemberExpression[27,36]
          object: Identifier[27,30] name="box"
          property: Identifier[31,36] name="value"
  body[1]: ExpressionStatement[37,45]
    expression: AssignmentExpression[37,44] operator="="
      left: MemberExpression[37,42]
        object: Identifier[37,40] name="out"
        property: Identifier[41,42] name="f"
      right: Identifier[43,44] name="f"
```

## prints {"mode":"beautify"}: code

```
function f() {
  a();
  b();
  throw box.value;
}
out.f = f;
```

## prints {"mode":"minify"}: code

```
function f(){a();b();throw box.value}out.f=f;
```

## prints {"mode":"minify","mangle":false}: code

```
function f(){a(),b();throw box.value}out.f=f;
```

## prints {"mode":"copy"}: code

```
function f(){a();b();throw box.value}out.f=f;

```
