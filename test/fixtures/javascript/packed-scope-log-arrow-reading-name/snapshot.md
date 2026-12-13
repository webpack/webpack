## tokenizes: tokens

```
export[0,6] const[7,12] name[13,14] =[15,16] ([17,18] )[18,19] =>[20,22] name[23,24] ;[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExportNamedDeclaration[0,25]
    declaration: VariableDeclaration[7,25] kind="const"
      declarations: VariableDeclarator[13,24]
        id: Identifier[13,14] name="f"
        init: ArrowFunctionExpression[17,24] expression
          body: Identifier[23,24] name="o"
```

## prints {"mode":"beautify"}: code

```
export const f = () => o;
```

## prints {"mode":"minify"}: code

```
export const f=()=>o;
```

## prints {"mode":"copy"}: code

```
export const f = () => o;

```
