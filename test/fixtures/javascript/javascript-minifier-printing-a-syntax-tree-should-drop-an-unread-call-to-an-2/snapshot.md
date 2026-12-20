## tokenizes: tokens

```
comment[0,24|2,22|0,2]/* export[25,31] const[32,37] name[38,39] =[40,41] ([42,43] )[43,44] =>[45,47] name[48,49] ([49,50] )[50,51] ;[51,52] name[53,54] ([54,55] )[55,56] ;[56,57] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body[0]: ExportNamedDeclaration[25,52]
    declaration: VariableDeclaration[32,52] kind="const"
      declarations: VariableDeclarator[38,51]
        id: Identifier[38,39] name="f"
        init: ArrowFunctionExpression[42,51] expression
          body: CallExpression[48,51]
            callee: Identifier[48,49] name="g"
  body[1]: ExpressionStatement[53,57]
    expression: CallExpression[53,56]
      callee: Identifier[53,54] name="f"
```

## prints {"mode":"beautify"}: code

```
export const f = () => g();
f();
```

## prints {"mode":"minify"}: code

```
export const f=()=>g();f();
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export const f=()=>g();
```

## prints {"mode":"copy"}: code

```
/*#__NO_SIDE_EFFECTS__*/ export const f = () => g(); f();
```
