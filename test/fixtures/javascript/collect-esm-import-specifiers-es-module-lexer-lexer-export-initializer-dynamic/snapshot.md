## tokenizes: tokens

```
export[7,13] const[14,19] name[20,21] =[22,23] import[24,30] ([30,31] string[31,34|32,33]="a" )[34,35] ,[35,36] name[37,38] =[39,40] num[41,42] ;[42,43] export[50,56] const[57,62] name[63,64] =[65,66] ([67,68] name[68,73] ([74,75] )[75,76] =>[77,79] name[80,85] import[86,92] ([92,93] string[93,96|94,95]="b" )[96,97] )[97,98] ([98,99] )[99,100] ,[100,101] name[102,103] =[104,105] num[106,107] ;[107,108] export[115,121] const[122,127] {[128,129] name[130,131] =[132,133] import[134,140] ([140,141] string[141,144|142,143]="c" )[144,145] }[146,147] =[148,149] name[150,151] ;[151,152] end=157
```

## parses: tree

```
Program[0,157] sourceType="module"
  body[0]: ExportNamedDeclaration[7,43]
    declaration: VariableDeclaration[14,43] kind="const"
      declarations[0]: VariableDeclarator[20,35]
        id: Identifier[20,21] name="x"
        init: ImportExpression[24,35]
          source: Literal[31,34] value="a" raw="\"a\""
      declarations[1]: VariableDeclarator[37,42]
        id: Identifier[37,38] name="y"
        init: Literal[41,42] value=2 raw="2"
  body[1]: ExportNamedDeclaration[50,108]
    declaration: VariableDeclaration[57,108] kind="const"
      declarations[0]: VariableDeclarator[63,100]
        id: Identifier[63,64] name="z"
        init: CallExpression[67,100]
          callee: ArrowFunctionExpression[68,97] expression async
            body: AwaitExpression[80,97]
              argument: ImportExpression[86,97]
                source: Literal[93,96] value="b" raw="\"b\""
      declarations[1]: VariableDeclarator[102,107]
        id: Identifier[102,103] name="w"
        init: Literal[106,107] value=3 raw="3"
  body[2]: ExportNamedDeclaration[115,152]
    declaration: VariableDeclaration[122,152] kind="const"
      declarations: VariableDeclarator[128,151]
        id: ObjectPattern[128,147]
          properties: Property[130,145] shorthand kind="init"
            key: Identifier[130,131] name="p"
            value: AssignmentPattern[130,145]
              left: Identifier[130,131] name="p"
              right: ImportExpression[134,145]
                source: Literal[141,144] value="c" raw="\"c\""
        init: Identifier[150,151] name="o"
```

## prints {"mode":"beautify"}: code

```
export const x = import("a"), y = 2;
export const z = (async () => await import("b"))(), w = 3;
export const { p = import("c") } = o;
```

## prints {"mode":"minify"}: code

```
export const x=import("a"),y=2;export const z=(async()=>await import("b"))(),w=3;export const{p=import("c")}=o;
```

## prints {"mode":"copy"}: code

```

      export const x = import("a"), y = 2;
      export const z = (async () => await import("b"))(), w = 3;
      export const { p = import("c") } = o;
    
```
