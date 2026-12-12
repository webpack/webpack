## tokenizes: tokens

```
var[0,3] {[4,5] name[6,7] ,[7,8] name[9,10] :[10,11] [[12,13] name[13,14] ][14,15] }[16,17] =[18,19] name[20,21] ,[21,22] name[23,24] =[25,26] ([27,28] name[28,29] ,[29,30] name[31,32] )[32,33] ;[33,34] name[35,38] {[39,40] name[41,42] =[43,44] num[45,46] ,[46,47] ...[48,51] name[51,52] }[53,54] =[55,56] name[57,58] ;[58,59] const[60,65] [[66,67] name[67,68] ,[68,69] ,[70,71] name[72,73] ][73,74] =[75,76] name[77,78] ;[78,79] end=79
```

## parses: tree

```
Program[0,79] sourceType="module"
  body[0]: VariableDeclaration[0,34] kind="var"
    declarations[0]: VariableDeclarator[4,21]
      id: ObjectPattern[4,17]
        properties[0]: Property[6,7] shorthand kind="init"
          key: Identifier[6,7] name="p"
          value: Identifier[6,7] name="p"
        properties[1]: Property[9,15] kind="init"
          key: Identifier[9,10] name="q"
          value: ArrayPattern[12,15]
            elements: Identifier[13,14] name="r"
      init: Identifier[20,21] name="a"
    declarations[1]: VariableDeclarator[23,33]
      id: Identifier[23,24] name="s"
      init: SequenceExpression[28,32]
        expressions[0]: Identifier[28,29] name="b"
        expressions[1]: Identifier[31,32] name="c"
  body[1]: VariableDeclaration[35,59] kind="let"
    declarations: VariableDeclarator[39,58]
      id: ObjectPattern[39,54]
        properties[0]: Property[41,46] shorthand kind="init"
          key: Identifier[41,42] name="t"
          value: AssignmentPattern[41,46]
            left: Identifier[41,42] name="t"
            right: Literal[45,46] value=1 raw="1"
        properties[1]: RestElement[48,52]
          argument: Identifier[51,52] name="u"
      init: Identifier[57,58] name="x"
  body[2]: VariableDeclaration[60,79] kind="const"
    declarations: VariableDeclarator[66,78]
      id: ArrayPattern[66,74]
        elements[0]: Identifier[67,68] name="v"
        elements[1]: null
        elements[2]: Identifier[72,73] name="w"
      init: Identifier[77,78] name="b"
```

## prints {"mode":"beautify"}: code

```
var { p, q: [r] } = a, s = (b, c);
let { t = 1, ...u } = x;
const [v, , w] = b;
```

## prints {"mode":"minify"}: code

```
var{p,q:[r]}=a,s=(b,c);let{t=1,...u}=x;const[v,,w]=b;
```

## prints {"mode":"copy"}: code

```
var { p, q: [r] } = a, s = (b, c); let { t = 1, ...u } = x; const [v, , w] = b;
```
