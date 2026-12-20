## tokenizes: tokens

```
export[0,6] name[7,10] name[11,12] =[13,14] num[15,16] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExportNamedDeclaration[0,16]
    declaration: VariableDeclaration[7,16] kind="let"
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
export let a = 1

```
