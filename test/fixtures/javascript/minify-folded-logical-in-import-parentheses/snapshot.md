## tokenizes: tokens

```
export[0,6] const[7,12] name[13,14] =[15,16] import[17,23] ([23,24] true[24,28] &&[29,31] ([32,33] name[33,34] ?[35,36] string[37,42|38,41]="./a" :[43,44] string[45,50|46,49]="./b" )[50,51] )[51,52] ;[52,53] export[54,60] const[61,66] name[67,68] =[69,70] import[71,77] ([77,78] false[78,83] ||[84,86] ([87,88] name[88,89] ?[90,91] string[92,97|93,96]="./a" :[98,99] string[100,105|101,104]="./b" )[105,106] )[106,107] ;[107,108] end=109
```

## parses: tree

```
Program[0,109] sourceType="module"
  body[0]: ExportNamedDeclaration[0,53]
    declaration: VariableDeclaration[7,53] kind="const"
      declarations: VariableDeclarator[13,52]
        id: Identifier[13,14] name="a"
        init: ImportExpression[17,52]
          source: LogicalExpression[24,51] operator="&&"
            left: Literal[24,28] value=true raw="true"
            right: ConditionalExpression[33,50]
              test: Identifier[33,34] name="x"
              consequent: Literal[37,42] value="./a" raw="\"./a\""
              alternate: Literal[45,50] value="./b" raw="\"./b\""
  body[1]: ExportNamedDeclaration[54,108]
    declaration: VariableDeclaration[61,108] kind="const"
      declarations: VariableDeclarator[67,107]
        id: Identifier[67,68] name="b"
        init: ImportExpression[71,107]
          source: LogicalExpression[78,106] operator="||"
            left: Literal[78,83] value=false raw="false"
            right: ConditionalExpression[88,105]
              test: Identifier[88,89] name="x"
              consequent: Literal[92,97] value="./a" raw="\"./a\""
              alternate: Literal[100,105] value="./b" raw="\"./b\""
```

## prints {"mode":"beautify"}: code

```
export const a = import(true && (x ? "./a" : "./b"));
export const b = import(false || (x ? "./a" : "./b"));
```

## prints {"mode":"minify"}: code

```
export const a=import(true&&(x?"./a":"./b"));export const b=import(false||(x?"./a":"./b"));
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
export const a=import(x?"./a":"./b");export const b=import(x?"./a":"./b");
```

## prints {"mode":"copy"}: code

```
export const a = import(true && (x ? "./a" : "./b"));
export const b = import(false || (x ? "./a" : "./b"));

```
