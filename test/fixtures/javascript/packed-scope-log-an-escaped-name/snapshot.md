## tokenizes: tokens

```
const[0,5] name[6,13]="ab" =[14,15] num[16,17] ;[17,18] export[19,25] default[26,33] name[34,36] ;[36,37] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="const"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,13] name="ab"
      init: Literal[16,17] value=1 raw="1"
  body[1]: ExportDefaultDeclaration[19,37]
    declaration: Identifier[34,36] name="ab"
```

## prints {"mode":"beautify"}: code

```
const ab = 1;
export default ab;
```

## prints {"mode":"minify"}: code

```
const ab=1;export default ab;
```

## prints {"mode":"copy"}: code

```
const \u0061b = 1;
export default ab;

```
