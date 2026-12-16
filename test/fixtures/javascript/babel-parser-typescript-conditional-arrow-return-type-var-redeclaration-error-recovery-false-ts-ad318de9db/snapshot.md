## tokenizes: tokens

```
name[0,1] ?[2,3] name[4,5] ?[6,7] ([8,9] name[9,10] )[10,11] :[12,13] name[14,15] =>[16,18] {[19,20] name[21,24] name[25,26] ;[26,27] }[28,29] :[30,31] name[32,33] ;[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ExpressionStatement[0,34]
    expression: ConditionalExpression[0,33]
      test: Identifier[0,1] name="a"
      consequent: ConditionalExpression[4,29]
        test: Identifier[4,5] name="b"
        consequent: Identifier[9,10] name="x"
        alternate: ArrowFunctionExpression[14,29]
          params: Identifier[14,15] name="c"
          body: BlockStatement[19,29]
            body: VariableDeclaration[21,27] kind="let"
              declarations: VariableDeclarator[25,26]
                id: Identifier[25,26] name="x"
      alternate: Identifier[32,33] name="e"
```

## prints {"mode":"beautify"}: code

```
a ? b ? x : (c) => {
  let x;
} : e;
```

## prints {"mode":"minify"}: code

```
a?b?x:c=>{let x}:e;
```

## prints {"mode":"copy"}: code

```
a ? b ? (x) : c => { let x; } : e;

```
