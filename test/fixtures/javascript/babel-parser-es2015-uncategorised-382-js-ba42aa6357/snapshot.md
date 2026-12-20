## tokenizes: tokens

```
export[0,6] name[7,10] name[11,14] =[15,16] num[17,18] ;[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExportNamedDeclaration[0,19]
    declaration: VariableDeclaration[7,19] kind="let"
      declarations: VariableDeclarator[11,18]
        id: Identifier[11,14] name="foo"
        init: Literal[17,18] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
export let foo = 1;
```

## prints {"mode":"minify"}: code

```
export let foo=1;
```

## prints {"mode":"copy"}: code

```
export let foo = 1;

```
