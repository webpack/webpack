## tokenizes: tokens

```
name[0,1] =[1,2] name[2,3] =>[3,5] {[5,6] ([6,7] function[7,15] ([15,16] )[16,17] {[17,18] }[18,19] )[19,20] ([20,21] )[21,22] ;[22,23] return[23,29] name[30,31] }[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ExpressionStatement[0,32]
    expression: AssignmentExpression[0,32] operator="="
      left: Identifier[0,1] name="f"
      right: ArrowFunctionExpression[2,32]
        params: Identifier[2,3] name="b"
        body: BlockStatement[5,32]
          body[0]: ExpressionStatement[6,23]
            expression: CallExpression[6,22]
              callee: FunctionExpression[7,19]
                body: BlockStatement[17,19]
          body[1]: ReturnStatement[23,31]
            argument: Identifier[30,31] name="b"
```

## prints {"mode":"beautify"}: code

```
f =
  b => {
    (function() {})();
    return b;
  };
```

## prints {"mode":"minify"}: code

```
f=b=>{(function(){})();return b};
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
f=n=>n;
```

## prints {"mode":"copy"}: code

```
f=b=>{(function(){})();return b}
```
