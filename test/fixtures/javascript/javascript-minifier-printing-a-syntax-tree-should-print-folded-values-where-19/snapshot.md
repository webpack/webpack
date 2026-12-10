## tokenizes: tokens

```
export[0,6] const[7,12] name[13,14] =[15,16] [[17,18] ([18,19] name[19,20] ,[20,21] name[22,23] )[23,24] =>[25,27] name[28,29] ([29,30] name[30,31] ,[31,32] name[33,34] )[34,35] ][35,36] ;[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: ExportNamedDeclaration[0,37]
    declaration: VariableDeclaration[7,37] kind="const"
      declarations: VariableDeclarator[13,36]
        id: Identifier[13,14] name="t"
        init: ArrayExpression[17,36]
          elements: ArrowFunctionExpression[18,35] expression
            params[0]: Identifier[19,20] name="l"
            params[1]: Identifier[22,23] name="c"
            body: CallExpression[28,35]
              callee: Identifier[28,29] name="g"
              arguments[0]: Identifier[30,31] name="l"
              arguments[1]: Identifier[33,34] name="c"
```

## prints {"mode":"beautify"}: code

```
export const t = [ (l, c) => g(l, c) ];
```

## prints {"mode":"minify"}: code

```
export const t=[(l,c)=>g(l,c)];
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
export const t=[(c,l)=>g(c,l)];
```
