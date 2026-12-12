## tokenizes: tokens

```
const[0,5] name[6,15] =[16,17] string[18,20|19,19]="" ;[20,21] export[22,28] {[29,30] name[31,40] name[41,43] string[44,57|45,56]="學而時習之，不亦說乎？" }[58,59] ;[59,60] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body[0]: VariableDeclaration[0,21] kind="const"
    declarations: VariableDeclarator[6,20]
      id: Identifier[6,15] name="quotation"
      init: Literal[18,20] raw="\"\""
  body[1]: ExportNamedDeclaration[22,60]
    specifiers: ExportSpecifier[31,57]
      local: Identifier[31,40] name="quotation"
      exported: Literal[44,57] value="學而時習之，不亦說乎？" raw="\"學而時習之，不亦說乎？\""
```

## prints {"mode":"beautify"}: code

```
const quotation = "";
export { quotation as "學而時習之，不亦說乎？" };
```

## prints {"mode":"minify"}: code

```
const quotation="";export{quotation as"學而時習之，不亦說乎？"};
```

## prints {"mode":"copy"}: code

```
const quotation = "";
export { quotation as "學而時習之，不亦說乎？" };

```
