## tokenizes: tokens

```
name[0,1] ?[2,3] name[4,5] ?[6,7] name[8,13] ([13,14] name[14,15] )[15,16] :[17,18] name[19,20] =>[21,23] {[24,25] name[26,29] name[30,31] ;[31,32] }[33,34] :[35,36] name[37,38] ;[38,39] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: ExpressionStatement[0,39]
    expression: ConditionalExpression[0,38]
      test: Identifier[0,1] name="a"
      consequent: ConditionalExpression[4,34]
        test: Identifier[4,5] name="b"
        consequent: CallExpression[8,16]
          callee: Identifier[8,13] name="async"
          arguments: Identifier[14,15] name="x"
        alternate: ArrowFunctionExpression[19,34]
          params: Identifier[19,20] name="c"
          body: BlockStatement[24,34]
            body: VariableDeclaration[26,32] kind="let"
              declarations: VariableDeclarator[30,31]
                id: Identifier[30,31] name="x"
      alternate: Identifier[37,38] name="e"
```

## prints {"mode":"beautify"}: code

```
a ? b ? async(x) : (c) => {
  let x;
} : e;
```

## prints {"mode":"minify"}: code

```
a?b?async(x):c=>{let x}:e;
```

## prints {"mode":"copy"}: code

```
a ? b ? async(x) : c => { let x; } : e;

```
