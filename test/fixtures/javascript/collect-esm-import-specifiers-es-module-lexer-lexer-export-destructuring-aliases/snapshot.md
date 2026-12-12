## tokenizes: tokens

```
export[7,13] const[14,19] {[20,21] name[22,23] :[23,24] name[25,26] ,[26,27] name[28,29] =[30,31] num[32,33] ,[33,34] name[35,36] :[36,37] {[38,39] name[40,41] }[42,43] ,[43,44] ...[45,48] name[48,52] }[53,54] =[55,56] name[57,60] ;[60,61] export[68,74] const[75,80] [[81,82] name[83,84] ,[84,85] ,[86,87] name[88,89] ,[89,90] [[91,92] name[93,94] ][95,96] ,[96,97] ...[98,101] name[101,105] ][106,107] =[108,109] name[110,113] ;[113,114] export[121,127] const[128,133] {[134,135] [[136,137] string[137,147|138,146]="computed" ][147,148] :[148,149] name[150,151] ,[151,152] string[153,158|154,157]="str" :[158,159] name[160,161] }[162,163] =[164,165] name[166,167] ,[167,168] name[169,170] =[171,172] num[173,174] ;[174,175] end=180
```

## parses: tree

```
Program[0,180] sourceType="module"
  body[0]: ExportNamedDeclaration[7,61]
    declaration: VariableDeclaration[14,61] kind="const"
      declarations: VariableDeclarator[20,60]
        id: ObjectPattern[20,54]
          properties[0]: Property[22,26] kind="init"
            key: Identifier[22,23] name="a"
            value: Identifier[25,26] name="x"
          properties[1]: Property[28,33] shorthand kind="init"
            key: Identifier[28,29] name="b"
            value: AssignmentPattern[28,33]
              left: Identifier[28,29] name="b"
              right: Literal[32,33] value=1 raw="1"
          properties[2]: Property[35,43] kind="init"
            key: Identifier[35,36] name="c"
            value: ObjectPattern[38,43]
              properties: Property[40,41] shorthand kind="init"
                key: Identifier[40,41] name="d"
                value: Identifier[40,41] name="d"
          properties[3]: RestElement[45,52]
            argument: Identifier[48,52] name="rest"
        init: Identifier[57,60] name="obj"
  body[1]: ExportNamedDeclaration[68,114]
    declaration: VariableDeclaration[75,114] kind="const"
      declarations: VariableDeclarator[81,113]
        id: ArrayPattern[81,107]
          elements[0]: Identifier[83,84] name="e"
          elements[1]: null
          elements[2]: Identifier[88,89] name="f"
          elements[3]: ArrayPattern[91,96]
            elements: Identifier[93,94] name="g"
          elements[4]: RestElement[98,105]
            argument: Identifier[101,105] name="tail"
        init: Identifier[110,113] name="arr"
  body[2]: ExportNamedDeclaration[121,175]
    declaration: VariableDeclaration[128,175] kind="const"
      declarations[0]: VariableDeclarator[134,167]
        id: ObjectPattern[134,163]
          properties[0]: Property[136,151] computed kind="init"
            key: Literal[137,147] value="computed" raw="'computed'"
            value: Identifier[150,151] name="h"
          properties[1]: Property[153,161] kind="init"
            key: Literal[153,158] value="str" raw="\"str\""
            value: Identifier[160,161] name="i"
        init: Identifier[166,167] name="o"
      declarations[1]: VariableDeclarator[169,174]
        id: Identifier[169,170] name="j"
        init: Literal[173,174] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
export const { a: x, b = 1, c: { d }, ...rest } = obj;
export const [e, , f, [g], ...tail] = arr;
export const { ["computed"]: h, str: i } = o, j = 1;
```

## prints {"mode":"minify"}: code

```
export const{a:x,b=1,c:{d},...rest}=obj;export const[e,,f,[g],...tail]=arr;export const{["computed"]:h,str:i}=o,j=1;
```

## prints {"mode":"copy"}: code

```

      export const { a: x, b = 1, c: { d }, ...rest } = obj;
      export const [ e, , f, [ g ], ...tail ] = arr;
      export const { ['computed']: h, "str": i } = o, j = 1;
    
```
