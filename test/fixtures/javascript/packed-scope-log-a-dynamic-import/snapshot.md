## tokenizes: tokens

```
export[0,6] const[7,12] name[13,14] =[15,16] import[17,23] ([23,24] string[24,29|25,28]="./a" )[29,30] ;[30,31] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ExportNamedDeclaration[0,31]
    declaration: VariableDeclaration[7,31] kind="const"
      declarations: VariableDeclarator[13,30]
        id: Identifier[13,14] name="p"
        init: ImportExpression[17,30]
          source: Literal[24,29] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
export const p = import("./a");
```

## prints {"mode":"minify"}: code

```
export const p=import("./a");
```

## prints {"mode":"copy"}: code

```
export const p = import("./a");

```
