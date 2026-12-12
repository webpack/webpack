## tokenizes: tokens

```
name[0,1] =[1,2] name[2,3] =>[3,5] {[5,6] name[6,7] ([7,8] )[8,9] ;[9,10] var[10,13] name[14,15] ;[15,16] return[16,22] name[23,24] }[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExpressionStatement[0,25]
    expression: AssignmentExpression[0,25] operator="="
      left: Identifier[0,1] name="f"
      right: ArrowFunctionExpression[2,25]
        params: Identifier[2,3] name="x"
        body: BlockStatement[5,25]
          body[0]: ExpressionStatement[6,10]
            expression: CallExpression[6,9]
              callee: Identifier[6,7] name="a"
          body[1]: VariableDeclaration[10,16] kind="var"
            declarations: VariableDeclarator[14,15]
              id: Identifier[14,15] name="y"
          body[2]: ReturnStatement[16,24]
            argument: Identifier[23,24] name="b"
```

## prints {"mode":"beautify"}: code

```
f =
  x => {
    a();
    var y;
    return b;
  };
```

## prints {"mode":"minify"}: code

```
f=x=>{a();var y;return b};
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
f=r=>(a(),b);
```

## prints {"mode":"copy"}: code

```
f=x=>{a();var y;return b}
```
