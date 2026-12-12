## tokenizes: tokens

```
name[0,1] ([1,2] {[2,3] name[3,4] :[4,5] name[6,9] ([9,10] )[10,11] ,[11,12] name[13,14] :[14,15] num[16,17] }[17,18] .[18,19] name[19,28] )[28,29] ;[29,30] name[30,31] ([31,32] {[32,33] name[33,34] :[34,35] name[36,39] ([39,40] )[40,41] ,[41,42] name[43,44] :[44,45] name[46,49] ([49,50] )[50,51] }[51,52] .[52,53] name[53,60] )[60,61] ;[61,62] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body[0]: ExpressionStatement[0,30]
    expression: CallExpression[0,29]
      callee: Identifier[0,1] name="f"
      arguments: MemberExpression[2,28]
        object: ObjectExpression[2,18]
          properties[0]: Property[3,11] kind="init"
            key: Identifier[3,4] name="a"
            value: CallExpression[6,11]
              callee: Identifier[6,9] name="foo"
          properties[1]: Property[13,17] kind="init"
            key: Identifier[13,14] name="b"
            value: Literal[16,17] value=5 raw="5"
        property: Identifier[19,28] name="__proto__"
  body[1]: ExpressionStatement[30,62]
    expression: CallExpression[30,61]
      callee: Identifier[30,31] name="f"
      arguments: MemberExpression[32,60]
        object: ObjectExpression[32,52]
          properties[0]: Property[33,41] kind="init"
            key: Identifier[33,34] name="a"
            value: CallExpression[36,41]
              callee: Identifier[36,39] name="foo"
          properties[1]: Property[43,51] kind="init"
            key: Identifier[43,44] name="b"
            value: CallExpression[46,51]
              callee: Identifier[46,49] name="bar"
        property: Identifier[53,60] name="invalid"
```

## prints {"mode":"beautify"}: code

```
f({ a: foo(), b: 5 }.__proto__);
f({ a: foo(), b: bar() }.invalid);
```

## prints {"mode":"minify"}: code

```
f({a:foo(),b:5}.__proto__);f({a:foo(),b:bar()}.invalid);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
f((foo(),{}.__proto__)),f((foo(),void bar()));
```

## prints {"mode":"copy"}: code

```
f({a: foo(), b: 5}.__proto__);f({a: foo(), b: bar()}.invalid);

```
