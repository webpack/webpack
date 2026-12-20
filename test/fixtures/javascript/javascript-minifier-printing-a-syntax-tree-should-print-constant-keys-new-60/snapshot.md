## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,19] ,[19,20] name[20,21] ,[21,22] name[22,23] )[23,24] {[24,25] if[25,27] ([27,28] name[28,29] )[29,30] return[30,36] {[36,37] name[37,41] :[41,42] name[42,43] }[43,44] ;[44,45] if[45,47] ([47,48] name[48,49] )[49,50] return[50,56] {[56,57] string[57,63|58,62]="kept" :[63,64] name[64,65] }[65,66] }[66,67] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body: ExportNamedDeclaration[0,67]
    declaration: FunctionDeclaration[7,67]
      id: Identifier[16,17] name="q"
      params[0]: Identifier[18,19] name="a"
      params[1]: Identifier[20,21] name="b"
      params[2]: Identifier[22,23] name="v"
      body: BlockStatement[24,67]
        body[0]: IfStatement[25,45]
          test: Identifier[28,29] name="a"
          consequent: ReturnStatement[30,45]
            argument: ObjectExpression[36,44]
              properties: Property[37,43] kind="init"
                key: Identifier[37,41] name="kept"
                value: Identifier[42,43] name="v"
        body[1]: IfStatement[45,66]
          test: Identifier[48,49] name="b"
          consequent: ReturnStatement[50,66]
            argument: ObjectExpression[56,66]
              properties: Property[57,65] kind="init"
                key: Literal[57,63] value="kept" raw="\"kept\""
                value: Identifier[64,65] name="v"
```

## prints {"mode":"beautify"}: code

```
export function q(a, b, v) {
  if (a) return { kept: v };
  if (b) return { kept: v };
}
```

## prints {"mode":"minify"}: code

```
export function q(a,b,v){if(a)return{kept:v};if(b)return{kept:v}}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true,"format":{"keep_quoted_props":true}}: code

```
export function q(t,e,r){if(t)return{kept:r};if(e)return{"kept":r}}
```

## prints {"mode":"copy"}: code

```
export function q(a,b,v){if(a)return{kept:v};if(b)return{"kept":v}}
```
