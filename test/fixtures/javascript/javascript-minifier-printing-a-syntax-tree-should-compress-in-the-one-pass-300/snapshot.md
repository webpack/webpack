## tokenizes: tokens

```
name[0,1] =[1,2] name[2,3] =>[3,5] {[5,6] void[6,10] function[11,19] ([19,20] )[20,21] {[21,22] num[22,23] }[23,24] ([24,25] )[25,26] ;[26,27] name[27,28] ([28,29] )[29,30] ;[30,31] return[31,37] name[38,39] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: ExpressionStatement[0,40]
    expression: AssignmentExpression[0,40] operator="="
      left: Identifier[0,1] name="f"
      right: ArrowFunctionExpression[2,40]
        params: Identifier[2,3] name="b"
        body: BlockStatement[5,40]
          body[0]: ExpressionStatement[6,27]
            expression: UnaryExpression[6,26] prefix operator="void"
              argument: CallExpression[11,26]
                callee: FunctionExpression[11,24]
                  body: BlockStatement[21,24]
                    body: ExpressionStatement[22,23]
                      expression: Literal[22,23] value=0 raw="0"
          body[1]: ExpressionStatement[27,31]
            expression: CallExpression[27,30]
              callee: Identifier[27,28] name="g"
          body[2]: ReturnStatement[31,39]
            argument: Identifier[38,39] name="b"
```

## prints {"mode":"beautify"}: code

```
f =
  b => {
    void function() {
      0;
    }();
    g();
    return b;
  };
```

## prints {"mode":"minify"}: code

```
f=b=>{void function(){0}();g();return b};
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
f=n=>(g(),n);
```

## prints {"mode":"copy"}: code

```
f=b=>{void function(){0}();g();return b}
```
