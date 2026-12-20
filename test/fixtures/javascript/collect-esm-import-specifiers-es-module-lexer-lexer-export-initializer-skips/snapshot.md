## tokenizes: tokens

```
export[7,13] const[14,19] name[20,21] =[22,23] `[24,25] template[25,26] ${[26,28] `[29,30] template[30,31] ${[31,33] name[34,35] }[36,37] template[37,38] `[38,39] }[40,41] template[41,42] `[42,43] ,[43,44] name[45,46] =[47,48] num[49,50] ;[50,51] export[58,64] const[65,70] name[71,72] =[73,74] `[75,76] template[76,76] ${[76,78] {[79,80] name[81,82] :[82,83] num[84,85] ,[85,86] name[87,88] :[88,89] num[90,91] }[92,93] }[94,95] template[95,95] `[95,96] ,[96,97] name[98,99] =[100,101] num[102,103] ;[103,104] export[111,117] const[118,123] name[124,126] =[127,128] ([129,130] name[130,131] )[131,132] =>[133,135] name[136,137] ,[137,138] name[139,140] =[141,142] num[143,144] ;[144,145] export[152,158] const[159,164] name[165,168] =[169,170] name[171,172] ?.[172,174] name[174,175] ?.[175,177] name[177,178] ,[178,179] name[180,181] =[182,183] num[184,185] ;[185,186] end=191
```

## parses: tree

```
Program[0,191] sourceType="module"
  body[0]: ExportNamedDeclaration[7,51]
    declaration: VariableDeclaration[14,51] kind="const"
      declarations[0]: VariableDeclarator[20,43]
        id: Identifier[20,21] name="t"
        init: TemplateLiteral[24,43]
          quasis[0]: TemplateElement[25,26] value={"raw":"a","cooked":"a"}
          quasis[1]: TemplateElement[41,42] value={"raw":"e","cooked":"e"} tail
          expressions: TemplateLiteral[29,39]
            quasis[0]: TemplateElement[30,31] value={"raw":"b","cooked":"b"}
            quasis[1]: TemplateElement[37,38] value={"raw":"d","cooked":"d"} tail
            expressions: Identifier[34,35] name="c"
      declarations[1]: VariableDeclarator[45,50]
        id: Identifier[45,46] name="u"
        init: Literal[49,50] value=1 raw="1"
  body[1]: ExportNamedDeclaration[58,104]
    declaration: VariableDeclaration[65,104] kind="const"
      declarations[0]: VariableDeclarator[71,96]
        id: Identifier[71,72] name="o"
        init: TemplateLiteral[75,96]
          quasis[0]: TemplateElement[76,76] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[95,95] value={"raw":"","cooked":""} tail
          expressions: ObjectExpression[79,93]
            properties[0]: Property[81,85] kind="init"
              key: Identifier[81,82] name="a"
              value: Literal[84,85] value=1 raw="1"
            properties[1]: Property[87,91] kind="init"
              key: Identifier[87,88] name="b"
              value: Literal[90,91] value=2 raw="2"
      declarations[1]: VariableDeclarator[98,103]
        id: Identifier[98,99] name="v"
        init: Literal[102,103] value=2 raw="2"
  body[2]: ExportNamedDeclaration[111,145]
    declaration: VariableDeclaration[118,145] kind="const"
      declarations[0]: VariableDeclarator[124,137]
        id: Identifier[124,126] name="fn"
        init: ArrowFunctionExpression[129,137] expression
          params: Identifier[130,131] name="a"
          body: Identifier[136,137] name="a"
      declarations[1]: VariableDeclarator[139,144]
        id: Identifier[139,140] name="w"
        init: Literal[143,144] value=3 raw="3"
  body[3]: ExportNamedDeclaration[152,186]
    declaration: VariableDeclaration[159,186] kind="const"
      declarations[0]: VariableDeclarator[165,178]
        id: Identifier[165,168] name="opt"
        init: ChainExpression[171,178]
          expression: MemberExpression[171,178] optional
            object: MemberExpression[171,175] optional
              object: Identifier[171,172] name="a"
              property: Identifier[174,175] name="b"
            property: Identifier[177,178] name="c"
      declarations[1]: VariableDeclarator[180,185]
        id: Identifier[180,181] name="x"
        init: Literal[184,185] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
export const t = `a${`b${c}d`}e`, u = 1;
export const o = `${{ a: 1, b: 2 }}`, v = 2;
export const fn = (a) => a, w = 3;
export const opt = a?.b?.c, x = 4;
```

## prints {"mode":"minify"}: code

```
export const t=`a${`b${c}d`}e`,u=1;export const o=`${{a:1,b:2}}`,v=2;export const fn=a=>a,w=3;export const opt=a?.b?.c,x=4;
```

## prints {"mode":"copy"}: code

```

      export const t = `a${ `b${ c }d` }e`, u = 1;
      export const o = `${ { a: 1, b: 2 } }`, v = 2;
      export const fn = (a) => a, w = 3;
      export const opt = a?.b?.c, x = 4;
    
```
