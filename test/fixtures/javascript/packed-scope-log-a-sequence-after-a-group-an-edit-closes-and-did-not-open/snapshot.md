## tokenizes: tokens

```
export[0,6] const[7,12] name[13,14] =[15,16] ([17,18] )[18,19] =>[20,22] ([23,24] name[24,25] )[25,26] ;[26,27] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ExportNamedDeclaration[0,27]
    declaration: VariableDeclaration[7,27] kind="const"
      declarations: VariableDeclarator[13,26]
        id: Identifier[13,14] name="f"
        init: ArrowFunctionExpression[17,26] expression
          body: Identifier[24,25] name="c"
```

## prints {"mode":"beautify"}: code

```
export const f = () => c;
```

## prints {"mode":"minify"}: code

```
export const f=()=>c;
```

## prints {"mode":"copy"}: code

```
export const f = () => (c);

```
