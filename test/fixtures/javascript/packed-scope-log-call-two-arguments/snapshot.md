## tokenizes: tokens

```
export[0,6] const[7,12] name[13,14] =[15,16] name[17,18] ([18,19] name[19,20] ,[20,21] name[22,23] )[23,24] ;[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExportNamedDeclaration[0,25]
    declaration: VariableDeclaration[7,25] kind="const"
      declarations: VariableDeclarator[13,24]
        id: Identifier[13,14] name="b"
        init: CallExpression[17,24]
          callee: Identifier[17,18] name="f"
          arguments[0]: Identifier[19,20] name="c"
          arguments[1]: Identifier[22,23] name="d"
```

## prints {"mode":"beautify"}: code

```
export const b = f(c, d);
```

## prints {"mode":"minify"}: code

```
export const b=f(c,d);
```

## prints {"mode":"copy"}: code

```
export const b = f(c, d);

```
