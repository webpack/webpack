## tokenizes: tokens

```
export[0,6] {[7,8] name[9,10] name[11,13] string[14,28|15,27]="😀" }[29,30] ;[30,31] var[32,35] name[36,37] ;[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body[0]: ExportNamedDeclaration[0,31]
    specifiers: ExportSpecifier[9,28]
      local: Identifier[9,10] name="a"
      exported: Literal[14,28] value="😀" raw="'\\uD83D\\uDE00'"
  body[1]: VariableDeclaration[32,38] kind="var"
    declarations: VariableDeclarator[36,37]
      id: Identifier[36,37] name="a"
```

## prints {"mode":"beautify"}: code

```
export { a as "😀" };
var a;
```

## prints {"mode":"minify"}: code

```
export{a as"😀"};var a;
```

## prints {"mode":"copy"}: code

```
export { a as '\uD83D\uDE00' }; var a;
```
