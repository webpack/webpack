## tokenizes: tokens

```
export[7,13] const[14,19] name[20,22] =[23,24] ([25,26] )[26,27] =>[28,30] regexp[31,35|32,33|34,35]=/x/g ,[35,36] name[37,38] =[39,40] num[41,42] ;[42,43] export[50,56] const[57,62] name[63,66] =[67,68] ([69,70] name[70,71] )[71,72] /[73,74] name[75,76] ,[76,77] name[78,79] =[80,81] num[82,83] ;[83,84] export[91,97] const[98,103] name[104,106] =[107,108] new[109,112] name[113,116] ([116,117] name[117,118] ,[118,119] name[120,121] )[121,122] ,[122,123] name[124,125] =[126,127] num[128,129] ;[129,130] export[137,143] const[144,149] name[150,152] =[153,154] comment[155,162|157,160|155,157]/* num[163,164] comment[165,172|167,170|165,167]/* ,[172,173] name[174,175] =[176,177] num[178,179] ;[179,180] end=185
```

## parses: tree

```
Program[0,185] sourceType="module"
  body[0]: ExportNamedDeclaration[7,43]
    declaration: VariableDeclaration[14,43] kind="const"
      declarations[0]: VariableDeclarator[20,35]
        id: Identifier[20,22] name="re"
        init: ArrowFunctionExpression[25,35] expression
          body: Literal[31,35] raw="/x/g"
      declarations[1]: VariableDeclarator[37,42]
        id: Identifier[37,38] name="a"
        init: Literal[41,42] value=1 raw="1"
  body[1]: ExportNamedDeclaration[50,84]
    declaration: VariableDeclaration[57,84] kind="const"
      declarations[0]: VariableDeclarator[63,76]
        id: Identifier[63,66] name="div"
        init: BinaryExpression[69,76] operator="/"
          left: Identifier[70,71] name="b"
          right: Identifier[75,76] name="c"
      declarations[1]: VariableDeclarator[78,83]
        id: Identifier[78,79] name="d"
        init: Literal[82,83] value=2 raw="2"
  body[2]: ExportNamedDeclaration[91,130]
    declaration: VariableDeclaration[98,130] kind="const"
      declarations[0]: VariableDeclarator[104,122]
        id: Identifier[104,106] name="nw"
        init: NewExpression[109,122]
          callee: Identifier[113,116] name="Foo"
          arguments[0]: Identifier[117,118] name="x"
          arguments[1]: Identifier[120,121] name="y"
      declarations[1]: VariableDeclarator[124,129]
        id: Identifier[124,125] name="e"
        init: Literal[128,129] value=3 raw="3"
  body[3]: ExportNamedDeclaration[137,180]
    declaration: VariableDeclaration[144,180] kind="const"
      declarations[0]: VariableDeclarator[150,164]
        id: Identifier[150,152] name="cm"
        init: Literal[163,164] value=4 raw="4"
      declarations[1]: VariableDeclarator[174,179]
        id: Identifier[174,175] name="f"
        init: Literal[178,179] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
export const re = () => /x/g, a = 1;
export const div = b / c, d = 2;
export const nw = new Foo(x, y), e = 3;
export const cm = 4, f = 5;
```

## prints {"mode":"minify"}: code

```
export const re=()=>/x/g,a=1;export const div=b/c,d=2;export const nw=new Foo(x,y),e=3;export const cm=4,f=5;
```

## prints {"mode":"copy"}: code

```

      export const re = () => /x/g, a = 1;
      export const div = (b) / c, d = 2;
      export const nw = new Foo(x, y), e = 3;
      export const cm = /* , */ 4 /* , */, f = 5;
    
```
