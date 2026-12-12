## tokenizes: tokens

```
export[0,6] const[7,12] name[13,14] =[14,15] [[15,16] string[16,19|17,18]="a" ,[19,20] string[20,24|21,23]="c`" ][24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExportNamedDeclaration[0,25]
    declaration: VariableDeclaration[7,25] kind="const"
      declarations: VariableDeclarator[13,25]
        id: Identifier[13,14] name="q"
        init: ArrayExpression[15,25]
          elements[0]: Literal[16,19] value="a" raw="\"a\""
          elements[1]: Literal[20,24] value="c`" raw="\"c`\""
```

## prints {"mode":"beautify"}: code

```
export const q = ["a", "c`"];
```

## prints {"mode":"minify"}: code

```
export const q=["a","c`"];
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true,"ecma":2020}: code

```
export const q=["a","c`"];
```

## prints {"mode":"copy"}: code

```
export const q=["a","c`"]
```
