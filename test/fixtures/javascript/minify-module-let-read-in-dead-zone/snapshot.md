## tokenizes: tokens

```
name[0,1] ;[1,2] name[3,6] name[7,8] ;[8,9] export[10,16] {[17,18] }[18,19] ;[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body[0]: ExpressionStatement[0,2]
    expression: Identifier[0,1] name="x"
  body[1]: VariableDeclaration[3,9] kind="let"
    declarations: VariableDeclarator[7,8]
      id: Identifier[7,8] name="x"
  body[2]: ExportNamedDeclaration[10,20]
```

## prints {"mode":"beautify"}: code

```
x;
let x;
export {};
```

## prints {"mode":"minify"}: code

```
x;let x;export{};
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
x;let x;export{};
```

## prints {"mode":"copy"}: code

```
x;
let x;
export {};

```
