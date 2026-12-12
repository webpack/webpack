## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] num[10,11] ;[11,12] export[13,19] {[20,21] name[22,23] name[24,26] string[27,30|28,29]="b" }[31,32] ;[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="const"
    declarations: VariableDeclarator[6,11]
      id: Identifier[6,7] name="a"
      init: Literal[10,11] value=1 raw="1"
  body[1]: ExportNamedDeclaration[13,33]
    specifiers: ExportSpecifier[22,30]
      local: Identifier[22,23] name="a"
      exported: Literal[27,30] value="b" raw="\"b\""
```

## prints {"mode":"beautify"}: code

```
const a = 1;
export { a as "b" };
```

## prints {"mode":"minify"}: code

```
const a=1;export{a as"b"};
```

## prints {"mode":"copy"}: code

```
const a = 1; export { a as "b" };
```
