## tokenizes: tokens

```
export[7,13] const[14,19] name[20,22] =[23,24] ([25,26] )[26,27] =>[28,30] {[31,32] if[33,35] ([36,37] name[37,38] )[38,39] {[40,41] }[41,42] regexp[43,46|44,45]=/,/ .[46,47] name[47,51] ([51,52] name[52,53] )[53,54] ;[54,55] return[56,62] num[63,64] }[65,66] ,[66,67] name[68,69] =[70,71] num[72,73] ;[73,74] export[81,87] const[88,93] name[94,96] =[97,98] class[99,104] {[105,106] name[107,108] ([108,109] )[109,110] {[111,112] switch[113,119] ([120,121] name[121,122] )[122,123] {[124,125] }[125,126] regexp[127,130|128,129]=/,/ .[130,131] name[131,135] ([135,136] name[136,137] )[137,138] }[139,140] }[141,142] ,[142,143] name[144,145] =[146,147] num[148,149] ;[149,150] end=155
```

## parses: tree

```
Program[0,155] sourceType="module"
  body[0]: ExportNamedDeclaration[7,74]
    declaration: VariableDeclaration[14,74] kind="const"
      declarations[0]: VariableDeclarator[20,66]
        id: Identifier[20,22] name="fn"
        init: ArrowFunctionExpression[25,66]
          body: BlockStatement[31,66]
            body[0]: IfStatement[33,42]
              test: Identifier[37,38] name="x"
              consequent: BlockStatement[40,42]
            body[1]: ExpressionStatement[43,55]
              expression: CallExpression[43,54]
                callee: MemberExpression[43,51]
                  object: Literal[43,46] raw="/,/"
                  property: Identifier[47,51] name="test"
                arguments: Identifier[52,53] name="y"
            body[2]: ReturnStatement[56,64]
              argument: Literal[63,64] value=1 raw="1"
      declarations[1]: VariableDeclarator[68,73]
        id: Identifier[68,69] name="a"
        init: Literal[72,73] value=2 raw="2"
  body[1]: ExportNamedDeclaration[81,150]
    declaration: VariableDeclaration[88,150] kind="const"
      declarations[0]: VariableDeclarator[94,142]
        id: Identifier[94,96] name="cl"
        init: ClassExpression[99,142]
          body: ClassBody[105,142]
            body: MethodDefinition[107,140] kind="method"
              key: Identifier[107,108] name="m"
              value: FunctionExpression[108,140]
                body: BlockStatement[111,140]
                  body[0]: SwitchStatement[113,126]
                    discriminant: Identifier[121,122] name="x"
                  body[1]: ExpressionStatement[127,138]
                    expression: CallExpression[127,138]
                      callee: MemberExpression[127,135]
                        object: Literal[127,130] raw="/,/"
                        property: Identifier[131,135] name="exec"
                      arguments: Identifier[136,137] name="y"
      declarations[1]: VariableDeclarator[144,149]
        id: Identifier[144,145] name="b"
        init: Literal[148,149] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
export const fn =
  () => {
    if (x) {}
    /,/.test(y);
    return 1;
  },
a = 2;
export const cl =
  class {
    m() {
      switch (x) {}
      /,/.exec(y);
    }
  },
b = 3;
```

## prints {"mode":"minify"}: code

```
export const fn=()=>{if(x){}/,/.test(y);return 1},a=2;export const cl=class{m(){switch(x){}/,/.exec(y)}},b=3;
```

## prints {"mode":"copy"}: code

```

      export const fn = () => { if (x) {} /,/.test(y); return 1 }, a = 2;
      export const cl = class { m() { switch (x) {} /,/.exec(y) } }, b = 3;
    
```
