## tokenizes: tokens

```
name[0,1] ([1,2] ([2,3] )[3,4] =>[4,6] {[6,7] name[7,8] ([8,9] )[9,10] ;[10,11] if[11,13] ([13,14] name[14,15] )[15,16] return[16,22] num[23,24] ;[24,25] return[25,31] num[32,33] ;[33,34] var[34,37] name[38,39] }[39,40] )[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: ExpressionStatement[0,41]
    expression: CallExpression[0,41]
      callee: Identifier[0,1] name="f"
      arguments: ArrowFunctionExpression[2,40]
        body: BlockStatement[6,40]
          body[0]: ExpressionStatement[7,11]
            expression: CallExpression[7,10]
              callee: Identifier[7,8] name="a"
          body[1]: IfStatement[11,25]
            test: Identifier[14,15] name="t"
            consequent: ReturnStatement[16,25]
              argument: Literal[23,24] value=1 raw="1"
          body[2]: ReturnStatement[25,34]
            argument: Literal[32,33] value=2 raw="2"
          body[3]: VariableDeclaration[34,39] kind="var"
            declarations: VariableDeclarator[38,39]
              id: Identifier[38,39] name="z"
```

## prints {"mode":"beautify"}: code

```
f(
  () => {
    a();
    if (t) return 1;
    return 2;
    var z;
  }
);
```

## prints {"mode":"minify"}: code

```
f(()=>{a();if(t)return 1;return 2;var z});
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
f(()=>{a();return t?1:2});
```

## prints {"mode":"copy"}: code

```
f(()=>{a();if(t)return 1;return 2;var z})
```
