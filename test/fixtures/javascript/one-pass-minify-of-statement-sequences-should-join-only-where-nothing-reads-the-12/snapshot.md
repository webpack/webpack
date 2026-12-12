## tokenizes: tokens

```
name[0,1] =[1,2] name[2,3] =>[3,5] {[5,6] name[6,13] .[13,14] name[14,17] ([17,18] num[18,19] )[19,20] ;[20,21] return[21,27] name[28,29] }[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ExpressionStatement[0,30]
    expression: AssignmentExpression[0,30] operator="="
      left: Identifier[0,1] name="f"
      right: ArrowFunctionExpression[2,30]
        params: Identifier[2,3] name="b"
        body: BlockStatement[5,30]
          body[0]: ExpressionStatement[6,21]
            expression: CallExpression[6,20]
              callee: MemberExpression[6,17]
                object: Identifier[6,13] name="console"
                property: Identifier[14,17] name="log"
              arguments: Literal[18,19] value=1 raw="1"
          body[1]: ReturnStatement[21,29]
            argument: Identifier[28,29] name="b"
```

## prints {"mode":"beautify"}: code

```
f =
  b => {
    console.log(1);
    return b;
  };
```

## prints {"mode":"minify"}: code

```
f=b=>{console.log(1);return b};
```

## prints {"mode":"minify","compress":{"toplevel":false,"drop_console":true},"mangle":{"toplevel":false}}: code

```
f=o=>o;
```

## prints {"mode":"copy"}: code

```
f=b=>{console.log(1);return b}
```
