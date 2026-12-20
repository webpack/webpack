## tokenizes: tokens

```
export[0,6] const[7,12] name[13,16] =[17,18] string[19,21|20,20]="" ;[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExportNamedDeclaration[0,22]
    declaration: VariableDeclaration[7,22] kind="const"
      declarations: VariableDeclarator[13,21]
        id: Identifier[13,16] name="foo"
        init: Literal[19,21] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
export const foo = "";
```

## prints {"mode":"minify"}: code

```
export const foo="";
```

## prints {"mode":"copy"}: code

```
export const foo = "";

```
