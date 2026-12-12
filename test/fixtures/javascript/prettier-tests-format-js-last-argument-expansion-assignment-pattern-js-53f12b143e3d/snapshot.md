## tokenizes: tokens

```
name[0,3] .[3,4] name[4,7] ([7,8] ([8,9] {[9,10] name[11,12] ,[12,13] name[14,15] =[16,17] ([18,19] )[19,20] =>[21,23] {[24,25] name[28,35] .[35,36] name[36,39] ;[39,40] }[41,42] }[42,43] )[43,44] =>[45,47] name[48,57] .[57,58] else[58,62] .[62,63] else[63,67] ([67,68] {[68,69] }[69,70] )[70,71] )[71,72] ;[72,73] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body: ExpressionStatement[0,73]
    expression: CallExpression[0,72]
      callee: MemberExpression[0,7]
        object: Identifier[0,3] name="bob"
        property: Identifier[4,7] name="doL"
      arguments: ArrowFunctionExpression[8,71] expression
        params: ObjectPattern[9,43]
          properties[0]: Property[11,12] shorthand kind="init"
            key: Identifier[11,12] name="a"
            value: Identifier[11,12] name="a"
          properties[1]: Property[14,42] shorthand kind="init"
            key: Identifier[14,15] name="b"
            value: AssignmentPattern[14,42]
              left: Identifier[14,15] name="b"
              right: ArrowFunctionExpression[18,42]
                body: BlockStatement[24,42]
                  body: ExpressionStatement[28,40]
                    expression: MemberExpression[28,39]
                      object: Identifier[28,35] name="console"
                      property: Identifier[36,39] name="log"
        body: CallExpression[48,71]
          callee: MemberExpression[48,67]
            object: MemberExpression[48,62]
              object: Identifier[48,57] name="something"
              property: Identifier[58,62] name="else"
            property: Identifier[63,67] name="else"
          arguments: ObjectExpression[68,70]
```

## prints {"mode":"beautify"}: code

```
bob.doL(
  (
    {
      a,
      b = () => {
        console.log;
      }
    }
  ) => something.else.else({})
);
```

## prints {"mode":"minify"}: code

```
bob.doL(({a,b=()=>{console.log}})=>something.else.else({}));
```

## prints {"mode":"copy"}: code

```
bob.doL(({ a, b = () => {
  console.log;
}}) => something.else.else({}));

```
