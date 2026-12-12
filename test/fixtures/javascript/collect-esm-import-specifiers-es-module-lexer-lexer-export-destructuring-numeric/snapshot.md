## tokenizes: tokens

```
export[7,13] const[14,19] {[20,21] num[22,23] :[23,24] name[25,26] ,[26,27] num[28,31] :[31,32] name[33,34] ,[34,35] num[36,39]=1000 :[39,40] name[41,42] ,[42,43] num[44,46]=1n :[46,47] name[48,49] ,[49,50] num[51,55]=255 :[55,56] name[57,58] }[59,60] =[61,62] name[63,64] ,[64,65] name[66,67] =[68,69] num[70,71] ;[71,72] end=77
```

## parses: tree

```
Program[0,77] sourceType="module"
  body: ExportNamedDeclaration[7,72]
    declaration: VariableDeclaration[14,72] kind="const"
      declarations[0]: VariableDeclarator[20,64]
        id: ObjectPattern[20,60]
          properties[0]: Property[22,26] kind="init"
            key: Literal[22,23] value=0 raw="0"
            value: Identifier[25,26] name="a"
          properties[1]: Property[28,34] kind="init"
            key: Literal[28,31] value=0.5 raw="0.5"
            value: Identifier[33,34] name="b"
          properties[2]: Property[36,42] kind="init"
            key: Literal[36,39] value=1000 raw="1e3"
            value: Identifier[41,42] name="c"
          properties[3]: Property[44,49] kind="init"
            key: Literal[44,46] value=1n raw="1n"
            value: Identifier[48,49] name="d"
          properties[4]: Property[51,58] kind="init"
            key: Literal[51,55] value=255 raw="0xff"
            value: Identifier[57,58] name="e"
        init: Identifier[63,64] name="o"
      declarations[1]: VariableDeclarator[66,71]
        id: Identifier[66,67] name="f"
        init: Literal[70,71] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
export const { 0: a, .5: b, 1e3: c, 1: d, 255: e } = o, f = 1;
```

## prints {"mode":"minify"}: code

```
export const{0:a,.5:b,1e3:c,1:d,255:e}=o,f=1;
```

## prints {"mode":"copy"}: code

```

      export const { 0: a, 0.5: b, 1e3: c, 1n: d, 0xff: e } = o, f = 1;
    
```
