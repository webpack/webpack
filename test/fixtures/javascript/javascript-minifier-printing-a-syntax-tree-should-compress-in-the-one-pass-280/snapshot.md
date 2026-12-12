## tokenizes: tokens

```
name[0,1] =[1,2] name[2,3] =>[3,5] {[5,6] name[6,7] ([7,8] )[8,9] ;[9,10] return[10,16] name[17,18] ;[18,19] name[19,20] ([20,21] )[21,22] }[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: AssignmentExpression[0,23] operator="="
      left: Identifier[0,1] name="f"
      right: ArrowFunctionExpression[2,23]
        params: Identifier[2,3] name="x"
        body: BlockStatement[5,23]
          body[0]: ExpressionStatement[6,10]
            expression: CallExpression[6,9]
              callee: Identifier[6,7] name="a"
          body[1]: ReturnStatement[10,19]
            argument: Identifier[17,18] name="b"
          body[2]: ExpressionStatement[19,22]
            expression: CallExpression[19,22]
              callee: Identifier[19,20] name="g"
```

## prints {"mode":"beautify"}: code

```
f =
  x => {
    a();
    return b;
    g();
  };
```

## prints {"mode":"minify"}: code

```
f=x=>{a();return b;g()};
```

## prints {"mode":"minify","compress":{"dead_code":false},"mangle":{"toplevel":false}}: code

```
f=r=>{return a(),b;g()};
```

## prints {"mode":"copy"}: code

```
f=x=>{a();return b;g()}
```
