## tokenizes: tokens

```
name[0,1] =[1,2] name[2,3] =>[3,5] {[5,6] name[6,7] ([7,8] )[8,9] ;[9,10] ([10,11] {[11,12] }[12,13] )[13,14] .[14,15] name[15,16] =[16,17] name[17,18] ;[18,19] return[19,25] num[26,27] }[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ExpressionStatement[0,28]
    expression: AssignmentExpression[0,28] operator="="
      left: Identifier[0,1] name="f"
      right: ArrowFunctionExpression[2,28]
        params: Identifier[2,3] name="x"
        body: BlockStatement[5,28]
          body[0]: ExpressionStatement[6,10]
            expression: CallExpression[6,9]
              callee: Identifier[6,7] name="a"
          body[1]: ExpressionStatement[10,19]
            expression: AssignmentExpression[10,18] operator="="
              left: MemberExpression[10,16]
                object: ObjectExpression[11,13]
                property: Identifier[15,16] name="b"
              right: Identifier[17,18] name="x"
          body[2]: ReturnStatement[19,27]
            argument: Literal[26,27] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
f =
  x => {
    a();
    ({}).b = x;
    return 1;
  };
```

## prints {"mode":"minify"}: code

```
f=x=>{a();({}).b=x;return 1};
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
f=r=>(a(),1);
```

## prints {"mode":"copy"}: code

```
f=x=>{a();({}).b=x;return 1}
```
