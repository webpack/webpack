## tokenizes: tokens

```
export[0,6] const[7,12] name[13,14] =[15,16] num[17,18] ;[18,19] export[20,26] default[27,34] string[35,43|36,42]="./nope" ;[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body[0]: ExportNamedDeclaration[0,19]
    declaration: VariableDeclaration[7,19] kind="const"
      declarations: VariableDeclarator[13,18]
        id: Identifier[13,14] name="a"
        init: Literal[17,18] value=1 raw="1"
  body[1]: ExportDefaultDeclaration[20,44]
    declaration: Literal[35,43] value="./nope" raw="\"./nope\""
```

## prints {"mode":"beautify"}: code

```
export const a = 1;
export default "./nope";
```

## prints {"mode":"minify"}: code

```
export const a=1;export default"./nope";
```

## prints {"mode":"copy"}: code

```
export const a = 1; export default "./nope";
```
