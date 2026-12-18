## tokenizes: tokens

```
export[0,6] name[7,10] name[11,12] =[13,14] ([15,16] name[16,17] )[17,18] =>[19,21] name[22,23] ;[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExportNamedDeclaration[0,24]
    declaration: VariableDeclaration[7,24] kind="let"
      declarations: VariableDeclarator[11,23]
        id: Identifier[11,12] name="a"
        init: ArrowFunctionExpression[15,23] expression
          params: Identifier[16,17] name="d"
          body: Identifier[22,23] name="d"
```

## prints {"mode":"beautify"}: code

```
export let a = (d) => d;
```

## prints {"mode":"minify"}: code

```
export let a=d=>d;
```

## prints {"mode":"copy"}: code

```
export let a = (d) => d;

```
