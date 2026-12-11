## tokenizes: tokens

```
name[0,3] name[4,6] =[7,8] name[8,9] ([9,10] ([10,11] name[11,12] )[13,14] =>[15,17] {[18,19] name[22,26] ([27,28] )[28,29] ;[29,30] comment[31,33|33,33|31,33]// }[34,35] )[35,36] ;[36,37] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: VariableDeclaration[0,37] kind="let"
    declarations: VariableDeclarator[4,36]
      id: Identifier[4,6] name="fn"
      init: CallExpression[8,36]
        callee: Identifier[8,9] name="a"
        arguments: ArrowFunctionExpression[10,35]
          params: Identifier[11,12] name="x"
          body: BlockStatement[18,35]
            body: ExpressionStatement[22,30]
              expression: CallExpression[22,29]
                callee: Identifier[22,26] name="quux"
```

## prints {"mode":"beautify"}: code

```
let fn =
  a(
    x => {
      quux();
    }
  );
```

## prints {"mode":"minify"}: code

```
let fn=a(x=>{quux()});
```

## prints {"mode":"copy"}: code

```
let fn =a((x ) => {
  quux (); //
});

```
