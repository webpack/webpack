## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,19] ,[19,20] name[20,21] ,[21,22] name[22,23] )[23,24] {[24,25] if[25,27] ([27,28] name[28,29] )[29,30] return[30,36] {[36,37] name[37,41] :[41,42] name[42,43] }[43,44] ;[44,45] if[45,47] ([47,48] name[48,49] )[49,50] return[50,56] {[56,57] string[57,63|58,62]="kept" :[63,64] name[64,65] }[65,66] ;[66,67] if[67,69] ([69,70] name[70,71] )[71,72] return[72,78] name[79,80] .[80,81] name[81,82] ;[82,83] if[83,85] ([85,86] name[86,87] )[87,88] return[88,94] name[95,96] .[96,97] name[97,98] }[98,99] end=99
```

## parses: tree

```
Program[0,99] sourceType="module"
  body: ExportNamedDeclaration[0,99]
    declaration: FunctionDeclaration[7,99]
      id: Identifier[16,17] name="q"
      params[0]: Identifier[18,19] name="a"
      params[1]: Identifier[20,21] name="b"
      params[2]: Identifier[22,23] name="v"
      body: BlockStatement[24,99]
        body[0]: IfStatement[25,45]
          test: Identifier[28,29] name="a"
          consequent: ReturnStatement[30,45]
            argument: ObjectExpression[36,44]
              properties: Property[37,43] kind="init"
                key: Identifier[37,41] name="kept"
                value: Identifier[42,43] name="v"
        body[1]: IfStatement[45,67]
          test: Identifier[48,49] name="b"
          consequent: ReturnStatement[50,67]
            argument: ObjectExpression[56,66]
              properties: Property[57,65] kind="init"
                key: Literal[57,63] value="kept" raw="\"kept\""
                value: Identifier[64,65] name="v"
        body[2]: IfStatement[67,83]
          test: Identifier[70,71] name="v"
          consequent: ReturnStatement[72,83]
            argument: MemberExpression[79,82]
              object: Identifier[79,80] name="v"
              property: Identifier[81,82] name="x"
        body[3]: IfStatement[83,98]
          test: Identifier[86,87] name="a"
          consequent: ReturnStatement[88,98]
            argument: MemberExpression[95,98]
              object: Identifier[95,96] name="v"
              property: Identifier[97,98] name="y"
```

## prints {"mode":"beautify"}: code

```
export function q(a, b, v) {
  if (a) return { kept: v };
  if (b) return { kept: v };
  if (v) return v.x;
  if (a) return v.y;
}
```

## prints {"mode":"minify"}: code

```
export function q(a,b,v){if(a)return{kept:v};if(b)return{kept:v};if(v)return v.x;if(a)return v.y}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export function q(r,t,e){if(r||t)return{kept:e};if(e)return e.x;if(r)return e.y}
```

## prints {"mode":"copy"}: code

```
export function q(a,b,v){if(a)return{kept:v};if(b)return{"kept":v};if(v)return v.x;if(a)return v.y}
```
