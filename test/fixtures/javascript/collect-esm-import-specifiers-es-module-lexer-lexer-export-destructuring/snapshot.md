## tokenizes: tokens

```
export[7,13] const[14,19] {[20,21] [[22,23] name[23,24] [[24,25] num[25,26] ][26,27] ][27,28] :[28,29] name[30,31] ,[31,32] [[33,34] `[34,35] template[35,36] `[36,37] ][37,38] :[38,39] name[40,41] }[42,43] =[44,45] name[46,47] ,[47,48] name[49,50] =[51,52] num[53,54] ;[54,55] export[62,68] const[69,74] [[75,76] ,[77,78] name[79,80] ,[80,81] ,[82,83] ,[84,85] name[86,87] ][88,89] =[90,91] name[92,95] ;[95,96] export[103,109] const[110,115] [[116,117] ...[118,121] [[121,122] name[123,124] ,[124,125] name[126,127] ][128,129] ][130,131] =[132,133] name[134,138] ;[138,139] export[146,152] const[153,158] {[159,160] name[161,162] :[162,163] [[164,165] name[166,167] ,[167,168] {[169,170] name[171,172] }[173,174] ][175,176] }[177,178] =[179,180] name[181,184] ;[184,185] end=190
```

## parses: tree

```
Program[0,190] sourceType="module"
  body[0]: ExportNamedDeclaration[7,55]
    declaration: VariableDeclaration[14,55] kind="const"
      declarations[0]: VariableDeclarator[20,47]
        id: ObjectPattern[20,43]
          properties[0]: Property[22,31] computed kind="init"
            key: MemberExpression[23,27] computed
              object: Identifier[23,24] name="a"
              property: Literal[25,26] value=0 raw="0"
            value: Identifier[30,31] name="y"
          properties[1]: Property[33,41] computed kind="init"
            key: TemplateLiteral[34,37]
              quasis: TemplateElement[35,36] value={"raw":"k","cooked":"k"} tail
            value: Identifier[40,41] name="z"
        init: Identifier[46,47] name="o"
      declarations[1]: VariableDeclarator[49,54]
        id: Identifier[49,50] name="p"
        init: Literal[53,54] value=1 raw="1"
  body[1]: ExportNamedDeclaration[62,96]
    declaration: VariableDeclaration[69,96] kind="const"
      declarations: VariableDeclarator[75,95]
        id: ArrayPattern[75,89]
          elements[0]: null
          elements[1]: Identifier[79,80] name="q"
          elements[2]: null
          elements[3]: null
          elements[4]: Identifier[86,87] name="r"
        init: Identifier[92,95] name="arr"
  body[2]: ExportNamedDeclaration[103,139]
    declaration: VariableDeclaration[110,139] kind="const"
      declarations: VariableDeclarator[116,138]
        id: ArrayPattern[116,131]
          elements: RestElement[118,129]
            argument: ArrayPattern[121,129]
              elements[0]: Identifier[123,124] name="s"
              elements[1]: Identifier[126,127] name="t"
        init: Identifier[134,138] name="arr2"
  body[3]: ExportNamedDeclaration[146,185]
    declaration: VariableDeclaration[153,185] kind="const"
      declarations: VariableDeclarator[159,184]
        id: ObjectPattern[159,178]
          properties: Property[161,176] kind="init"
            key: Identifier[161,162] name="u"
            value: ArrayPattern[164,176]
              elements[0]: Identifier[166,167] name="v"
              elements[1]: ObjectPattern[169,174]
                properties: Property[171,172] shorthand kind="init"
                  key: Identifier[171,172] name="w"
                  value: Identifier[171,172] name="w"
        init: Identifier[181,184] name="obj"
```

## prints {"mode":"beautify"}: code

```
export const { [a[0]]: y, [`k`]: z } = o, p = 1;
export const [, q, , , r] = arr;
export const [...[s, t]] = arr2;
export const { u: [v, { w }] } = obj;
```

## prints {"mode":"minify"}: code

```
export const{[a[0]]:y,[`k`]:z}=o,p=1;export const[,q,,,r]=arr;export const[...[s,t]]=arr2;export const{u:[v,{w}]}=obj;
```

## prints {"mode":"copy"}: code

```

      export const { [a[0]]: y, [`k`]: z } = o, p = 1;
      export const [ , q, , , r ] = arr;
      export const [ ...[ s, t ] ] = arr2;
      export const { u: [ v, { w } ] } = obj;
    
```
