## tokenizes: tokens

```
void[0,4] {[5,6] name[6,7] :[7,8] name[8,9] ([9,10] )[10,11] }[11,12] .[12,13] name[13,14] ;[14,15] typeof[15,21] function[22,30] ([30,31] )[31,32] {[32,33] return[33,39] name[40,41] ([41,42] )[42,43] }[43,44] ([44,45] )[45,46] .[46,47] name[47,48] ;[48,49] delete[49,55] {[56,57] name[57,58] :[58,59] name[59,60] ([60,61] )[61,62] }[62,63] .[63,64] name[64,65] .[65,66] name[66,67] ([67,68] )[68,69] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body[0]: ExpressionStatement[0,15]
    expression: UnaryExpression[0,14] prefix operator="void"
      argument: MemberExpression[5,14]
        object: ObjectExpression[5,12]
          properties: Property[6,11] kind="init"
            key: Identifier[6,7] name="a"
            value: CallExpression[8,11]
              callee: Identifier[8,9] name="g"
        property: Identifier[13,14] name="b"
  body[1]: ExpressionStatement[15,49]
    expression: UnaryExpression[15,48] prefix operator="typeof"
      argument: MemberExpression[22,48]
        object: CallExpression[22,46]
          callee: FunctionExpression[22,44]
            body: BlockStatement[32,44]
              body: ReturnStatement[33,43]
                argument: CallExpression[40,43]
                  callee: Identifier[40,41] name="g"
        property: Identifier[47,48] name="x"
  body[2]: ExpressionStatement[49,69]
    expression: UnaryExpression[49,69] prefix operator="delete"
      argument: CallExpression[56,69]
        callee: MemberExpression[56,67]
          object: MemberExpression[56,65]
            object: ObjectExpression[56,63]
              properties: Property[57,62] kind="init"
                key: Identifier[57,58] name="a"
                value: CallExpression[59,62]
                  callee: Identifier[59,60] name="g"
            property: Identifier[64,65] name="b"
          property: Identifier[66,67] name="c"
```

## prints {"mode":"beautify"}: code

```
void { a: g() }.b;
typeof function () {
  return g();
}()
  .x;
delete { a: g() }.b.c();
```

## prints {"mode":"minify"}: code

```
void{a:g()}.b;typeof function(){return g()}().x;delete{a:g()}.b.c();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
(void g());g().x;({a:g()}).b.c();
```

## prints {"mode":"copy"}: code

```
void {a:g()}.b;typeof function(){return g()}().x;delete {a:g()}.b.c()
```
