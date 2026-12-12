## tokenizes: tokens

```
name[0,1] =[1,2] name[2,3] =>[3,5] {[5,6] name[6,7] ([7,8] )[8,9] ;[9,10] return[10,16] }[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: AssignmentExpression[0,17] operator="="
      left: Identifier[0,1] name="f"
      right: ArrowFunctionExpression[2,17]
        params: Identifier[2,3] name="x"
        body: BlockStatement[5,17]
          body[0]: ExpressionStatement[6,10]
            expression: CallExpression[6,9]
              callee: Identifier[6,7] name="a"
          body[1]: ReturnStatement[10,16]
```

## prints {"mode":"beautify"}: code

```
f =
  x => {
    a();
    return;
  };
```

## prints {"mode":"minify"}: code

```
f=x=>{a();return};
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
f=r=>{a()};
```

## prints {"mode":"copy"}: code

```
f=x=>{a();return}
```
