## tokenizes: tokens

```
export[0,6] const[7,12] name[13,14] =[15,16] name[17,21] .[21,22] name[22,25] ([25,26] ...[26,29] name[29,30] .[30,31] name[31,36] )[36,37] ;[37,38] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ExportNamedDeclaration[0,38]
    declaration: VariableDeclaration[7,38] kind="const"
      declarations: VariableDeclarator[13,37]
        id: Identifier[13,14] name="m"
        init: CallExpression[17,37]
          callee: MemberExpression[17,25]
            object: Identifier[17,21] name="Math"
            property: Identifier[22,25] name="max"
          arguments: SpreadElement[26,36]
            argument: MemberExpression[29,36]
              object: Identifier[29,30] name="a"
              property: Identifier[31,36] name="items"
```

## prints {"mode":"beautify"}: code

```
export const m = Math.max(...a.items);
```

## prints {"mode":"minify"}: code

```
export const m=Math.max(...a.items);
```

## prints {"mode":"copy"}: code

```
export const m = Math.max(...a.items);

```
