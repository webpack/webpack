## tokenizes: tokens

```
export[0,6] {[7,8] name[9,10] name[11,13] string[14,17|15,16]="b" }[18,19] ;[19,20] name[21,24] name[25,26] ;[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body[0]: ExportNamedDeclaration[0,20]
    specifiers: ExportSpecifier[9,17]
      local: Identifier[9,10] name="a"
      exported: Literal[14,17] value="b" raw="\"b\""
  body[1]: VariableDeclaration[21,27] kind="let"
    declarations: VariableDeclarator[25,26]
      id: Identifier[25,26] name="a"
```

## prints {"mode":"beautify"}: code

```
export { a as "b" };
let a;
```

## prints {"mode":"minify"}: code

```
export{a as"b"};let a;
```

## prints {"mode":"copy"}: code

```
export { a as "b" }; let a;
```
