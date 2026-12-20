## tokenizes: tokens

```
export[0,6] const[7,12] name[13,16] =[17,18] num[19,20] ;[20,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExportNamedDeclaration[0,21]
    declaration: VariableDeclaration[7,21] kind="const"
      declarations: VariableDeclarator[13,20]
        id: Identifier[13,16] name="foo"
        init: Literal[19,20] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
export const foo = 1;
```

## prints {"mode":"minify"}: code

```
export const foo=1;
```

## prints {"mode":"copy"}: code

```
export const foo = 1;

```
