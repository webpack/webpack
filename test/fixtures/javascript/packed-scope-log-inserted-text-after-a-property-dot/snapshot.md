## tokenizes: tokens

```
export[0,6] const[7,12] name[13,14] =[15,16] name[17,21] .[21,22] name[22,25] ;[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExportNamedDeclaration[0,26]
    declaration: VariableDeclaration[7,26] kind="const"
      declarations: VariableDeclarator[13,25]
        id: Identifier[13,14] name="b"
        init: MemberExpression[17,25]
          object: Identifier[17,21] name="Math"
          property: Identifier[22,25] name="max"
```

## prints {"mode":"beautify"}: code

```
export const b = Math.max;
```

## prints {"mode":"minify"}: code

```
export const b=Math.max;
```

## prints {"mode":"copy"}: code

```
export const b = Math.max;

```
