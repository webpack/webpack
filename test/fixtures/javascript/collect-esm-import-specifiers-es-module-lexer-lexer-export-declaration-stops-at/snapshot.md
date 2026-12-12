## tokenizes: tokens

```
export[7,13] const[14,19] name[20,21] =[22,23] num[24,25] name[32,35] ,[35,36] name[37,40] ;[40,41] export[48,54] const[55,60] name[61,62] =[63,64] num[65,66] const[73,78] name[79,80] =[81,82] num[83,84] ,[84,85] name[86,87] =[88,89] num[90,91] end=96
```

## parses: tree

```
Program[0,96] sourceType="module"
  body[0]: ExportNamedDeclaration[7,25]
    declaration: VariableDeclaration[14,25] kind="const"
      declarations: VariableDeclarator[20,25]
        id: Identifier[20,21] name="k"
        init: Literal[24,25] value=1 raw="1"
  body[1]: ExpressionStatement[32,41]
    expression: SequenceExpression[32,40]
      expressions[0]: Identifier[32,35] name="foo"
      expressions[1]: Identifier[37,40] name="bar"
  body[2]: ExportNamedDeclaration[48,66]
    declaration: VariableDeclaration[55,66] kind="const"
      declarations: VariableDeclarator[61,66]
        id: Identifier[61,62] name="m"
        init: Literal[65,66] value=2 raw="2"
  body[3]: VariableDeclaration[73,91] kind="const"
    declarations[0]: VariableDeclarator[79,84]
      id: Identifier[79,80] name="n"
      init: Literal[83,84] value=3 raw="3"
    declarations[1]: VariableDeclarator[86,91]
      id: Identifier[86,87] name="o"
      init: Literal[90,91] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
export const k = 1;
foo, bar;
export const m = 2;
const n = 3, o = 4;
```

## prints {"mode":"minify"}: code

```
export const k=1;foo,bar;export const m=2;const n=3,o=4;
```

## prints {"mode":"copy"}: code

```

      export const k = 1
      foo, bar;
      export const m = 2
      const n = 3, o = 4
    
```
