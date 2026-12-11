## tokenizes: tokens

```
name[0,1] ([1,2] name[2,3] =>[4,6] {[7,8] var[9,12] name[13,14] =[15,16] num[17,18] ;[18,19] if[20,22] ([23,24] {[24,25] }[25,26] .[26,27] name[27,28] )[28,29] return[30,36] num[37,38] ;[38,39] return[40,46] num[47,48] }[49,50] )[50,51] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body: ExpressionStatement[0,51]
    expression: CallExpression[0,51]
      callee: Identifier[0,1] name="g"
      arguments: ArrowFunctionExpression[2,50]
        params: Identifier[2,3] name="x"
        body: BlockStatement[7,50]
          body[0]: VariableDeclaration[9,19] kind="var"
            declarations: VariableDeclarator[13,18]
              id: Identifier[13,14] name="u"
              init: Literal[17,18] value=1 raw="1"
          body[1]: IfStatement[20,39]
            test: MemberExpression[24,28]
              object: ObjectExpression[24,26]
              property: Identifier[27,28] name="a"
            consequent: ReturnStatement[30,39]
              argument: Literal[37,38] value=1 raw="1"
          body[2]: ReturnStatement[40,48]
            argument: Literal[47,48] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
g(
  x => {
    var u = 1;
    if ({}.a) return 1;
    return 2;
  }
);
```

## prints {"mode":"minify"}: code

```
g(x=>{var u=1;if({}.a)return 1;return 2});
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
g(r=>2);
```

## prints {"mode":"copy"}: code

```
g(x => { var u = 1; if ({}.a) return 1; return 2 })
```
