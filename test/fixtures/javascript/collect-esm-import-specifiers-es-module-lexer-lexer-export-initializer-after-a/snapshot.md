## tokenizes: tokens

```
export[7,13] const[14,19] name[20,21] =[22,23] ([24,25] )[25,26] =>[27,29] {[30,31] return[32,38] regexp[39,43|40,41|42,43]=/,/g }[44,45] ,[45,46] name[47,48] =[49,50] num[51,52] ;[52,53] export[60,66] const[67,72] name[73,74] =[75,76] typeof[77,83] regexp[84,88|85,86|87,88]=/,/g ,[88,89] name[90,91] =[92,93] num[94,95] ;[95,96] export[103,109] const[110,115] name[116,117] =[118,119] function[120,128] *[128,129] ([129,130] )[130,131] {[131,132] name[133,138] regexp[139,143|140,141|142,143]=/,/g }[144,145] ,[145,146] name[147,148] =[149,150] num[151,152] ;[152,153] export[160,166] const[167,172] name[173,174] =[175,176] void[177,181] regexp[182,186|183,184|185,186]=/,/g ,[186,187] name[188,189] =[190,191] num[192,193] ;[193,194] end=199
```

## parses: tree

```
Program[0,199] sourceType="module"
  body[0]: ExportNamedDeclaration[7,53]
    declaration: VariableDeclaration[14,53] kind="const"
      declarations[0]: VariableDeclarator[20,45]
        id: Identifier[20,21] name="f"
        init: ArrowFunctionExpression[24,45]
          body: BlockStatement[30,45]
            body: ReturnStatement[32,43]
              argument: Literal[39,43] raw="/,/g"
      declarations[1]: VariableDeclarator[47,52]
        id: Identifier[47,48] name="b"
        init: Literal[51,52] value=2 raw="2"
  body[1]: ExportNamedDeclaration[60,96]
    declaration: VariableDeclaration[67,96] kind="const"
      declarations[0]: VariableDeclarator[73,88]
        id: Identifier[73,74] name="h"
        init: UnaryExpression[77,88] prefix operator="typeof"
          argument: Literal[84,88] raw="/,/g"
      declarations[1]: VariableDeclarator[90,95]
        id: Identifier[90,91] name="c"
        init: Literal[94,95] value=3 raw="3"
  body[2]: ExportNamedDeclaration[103,153]
    declaration: VariableDeclaration[110,153] kind="const"
      declarations[0]: VariableDeclarator[116,145]
        id: Identifier[116,117] name="g"
        init: FunctionExpression[120,145] generator
          body: BlockStatement[131,145]
            body: ExpressionStatement[133,143]
              expression: YieldExpression[133,143]
                argument: Literal[139,143] raw="/,/g"
      declarations[1]: VariableDeclarator[147,152]
        id: Identifier[147,148] name="d"
        init: Literal[151,152] value=4 raw="4"
  body[3]: ExportNamedDeclaration[160,194]
    declaration: VariableDeclaration[167,194] kind="const"
      declarations[0]: VariableDeclarator[173,186]
        id: Identifier[173,174] name="v"
        init: UnaryExpression[177,186] prefix operator="void"
          argument: Literal[182,186] raw="/,/g"
      declarations[1]: VariableDeclarator[188,193]
        id: Identifier[188,189] name="e"
        init: Literal[192,193] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
export const f = () => /,/g, b = 2;
export const h = typeof /,/g, c = 3;
export const g =
  function*() {
    yield /,/g;
  },
d = 4;
export const v = void /,/g, e = 5;
```

## prints {"mode":"minify"}: code

```
export const f=()=>/,/g,b=2;export const h=typeof/,/g,c=3;export const g=function*(){yield/,/g},d=4;export const v=void/,/g,e=5;
```

## prints {"mode":"copy"}: code

```

      export const f = () => { return /,/g }, b = 2;
      export const h = typeof /,/g, c = 3;
      export const g = function*(){ yield /,/g }, d = 4;
      export const v = void /,/g, e = 5;
    
```
