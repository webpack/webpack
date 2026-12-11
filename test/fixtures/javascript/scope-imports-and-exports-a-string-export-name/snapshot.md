## tokenizes: tokens

```
var[0,3] name[4,5] ;[5,6] export[7,13] {[14,15] name[16,17] name[18,20] string[21,26|22,25]="str" }[27,28] ;[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="var"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: ExportNamedDeclaration[7,29]
    specifiers: ExportSpecifier[16,26]
      local: Identifier[16,17] name="a"
      exported: Literal[21,26] value="str" raw="'str'"
```

## prints {"mode":"beautify"}: code

```
var a;
export { a as "str" };
```

## prints {"mode":"minify"}: code

```
var a;export{a as"str"};
```

## prints {"mode":"copy"}: code

```
var a; export { a as 'str' };
```
