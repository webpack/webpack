## tokenizes: tokens

```
name[0,6] ([6,7] )[7,8] .[8,9] name[9,13] ([13,14] name[14,15] =>[16,18] name[19,20] )[20,21] [[24,25] string[25,30|26,29]="abc" ][30,31] ([31,32] name[32,33] =>[34,36] name[37,38] )[38,39] [[42,43] name[43,46] ][46,47] ([47,48] name[48,49] =>[50,52] name[53,54] )[54,55] ;[55,56] ([58,59] {[59,60] }[60,61] .[61,62] name[62,63] ([63,64] )[64,65] .[65,66] name[66,67] ([67,68] )[68,69] )[69,70] ;[70,71] ([72,73] {[73,74] }[74,75] )[75,76] .[76,77] name[77,78] ([78,79] )[79,80] .[80,81] name[81,82] ([82,83] )[83,84] ;[84,85] end=86
```

## parses: tree

```
Program[0,86] sourceType="module"
  body[0]: ExpressionStatement[0,56]
    expression: CallExpression[0,55]
      callee: MemberExpression[0,47] computed
        object: CallExpression[0,39]
          callee: MemberExpression[0,31] computed
            object: CallExpression[0,21]
              callee: MemberExpression[0,13]
                object: CallExpression[0,8]
                  callee: Identifier[0,6] name="method"
                property: Identifier[9,13] name="then"
              arguments: ArrowFunctionExpression[14,20] expression
                params: Identifier[14,15] name="x"
                body: Identifier[19,20] name="x"
            property: Literal[25,30] value="abc" raw="\"abc\""
          arguments: ArrowFunctionExpression[32,38] expression
            params: Identifier[32,33] name="x"
            body: Identifier[37,38] name="x"
        property: Identifier[43,46] name="abc"
      arguments: ArrowFunctionExpression[48,54] expression
        params: Identifier[48,49] name="x"
        body: Identifier[53,54] name="x"
  body[1]: ExpressionStatement[58,71]
    expression: CallExpression[59,69]
      callee: MemberExpression[59,67]
        object: CallExpression[59,65]
          callee: MemberExpression[59,63]
            object: ObjectExpression[59,61]
            property: Identifier[62,63] name="a"
        property: Identifier[66,67] name="b"
  body[2]: ExpressionStatement[72,85]
    expression: CallExpression[72,84]
      callee: MemberExpression[72,82]
        object: CallExpression[72,80]
          callee: MemberExpression[72,78]
            object: ObjectExpression[73,75]
            property: Identifier[77,78] name="a"
        property: Identifier[81,82] name="b"
```

## prints {"mode":"beautify"}: code

```
method().then((x) => x)["abc"]((x) => x)[abc]((x) => x);

({}).a().b();
({}).a().b();
```

## prints {"mode":"minify"}: code

```
method().then(x=>x)["abc"](x=>x)[abc](x=>x);({}).a().b();({}).a().b();
```

## prints {"mode":"copy"}: code

```
method().then(x => x)
  ["abc"](x => x)
  [abc](x => x);

({}.a().b());
({}).a().b();

```
