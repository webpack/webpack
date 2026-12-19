## tokenizes: tokens

```
export[0,6] name[7,10] name[11,12] =[13,14] num[15,16] ;[16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExportNamedDeclaration[0,17]
    declaration: VariableDeclaration[7,17] kind="let"
      declarations: VariableDeclarator[11,16]
        id: Identifier[11,12] name="a"
        init: Literal[15,16] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
export let a = 1;
```

## prints {"mode":"minify"}: code

```
export let a=1;
```

## prints {"mode":"copy"}: code

```
export let a = 1;

```
