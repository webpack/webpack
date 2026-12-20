## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] default[10,17] :[17,18] num[19,20] ,[20,21] name[22,24] :[24,25] num[26,27] ,[27,28] name[29,34] :[34,35] num[36,37] }[38,39] ,[39,40] name[41,42] =[43,44] num[45,46] ;[46,47] var[48,51] name[52,53] =[54,55] name[56,57] ?.[57,59] default[59,66] /[67,68] name[69,70] /[71,72] num[73,74] ;[74,75] name[76,77] =[78,79] name[80,81] ?.[81,83] name[83,85] /[86,87] name[88,89] /[90,91] num[92,93] ;[93,94] function[95,103] *[103,104] name[105,106] ([106,107] )[107,108] {[109,110] name[112,113] =[114,115] name[116,117] ?.[117,119] name[119,124] /[125,126] name[127,128] /[129,130] num[131,132] ;[132,133] }[134,135] end=136
```

## parses: tree

```
Program[0,136] sourceType="module"
  body[0]: VariableDeclaration[0,47] kind="var"
    declarations[0]: VariableDeclarator[4,39]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[8,39]
        properties[0]: Property[10,20] kind="init"
          key: Identifier[10,17] name="default"
          value: Literal[19,20] value=8 raw="8"
        properties[1]: Property[22,27] kind="init"
          key: Identifier[22,24] name="of"
          value: Literal[26,27] value=4 raw="4"
        properties[2]: Property[29,37] kind="init"
          key: Identifier[29,34] name="yield"
          value: Literal[36,37] value=2 raw="2"
    declarations[1]: VariableDeclarator[41,46]
      id: Identifier[41,42] name="x"
      init: Literal[45,46] value=2 raw="2"
  body[1]: VariableDeclaration[48,75] kind="var"
    declarations: VariableDeclarator[52,74]
      id: Identifier[52,53] name="b"
      init: BinaryExpression[56,74] operator="/"
        left: BinaryExpression[56,70] operator="/"
          left: ChainExpression[56,66]
            expression: MemberExpression[56,66] optional
              object: Identifier[56,57] name="o"
              property: Identifier[59,66] name="default"
          right: Identifier[69,70] name="x"
        right: Literal[73,74] value=1 raw="1"
  body[2]: ExpressionStatement[76,94]
    expression: AssignmentExpression[76,93] operator="="
      left: Identifier[76,77] name="b"
      right: BinaryExpression[80,93] operator="/"
        left: BinaryExpression[80,89] operator="/"
          left: ChainExpression[80,85]
            expression: MemberExpression[80,85] optional
              object: Identifier[80,81] name="o"
              property: Identifier[83,85] name="of"
          right: Identifier[88,89] name="x"
        right: Literal[92,93] value=1 raw="1"
  body[3]: FunctionDeclaration[95,135] generator
    id: Identifier[105,106] name="g"
    body: BlockStatement[109,135]
      body: ExpressionStatement[112,133]
        expression: AssignmentExpression[112,132] operator="="
          left: Identifier[112,113] name="b"
          right: BinaryExpression[116,132] operator="/"
            left: BinaryExpression[116,128] operator="/"
              left: ChainExpression[116,124]
                expression: MemberExpression[116,124] optional
                  object: Identifier[116,117] name="o"
                  property: Identifier[119,124] name="yield"
              right: Identifier[127,128] name="x"
            right: Literal[131,132] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var o = { default: 8, of: 4, yield: 2 }, x = 2;
var b = o?.default / x / 1;
b = o?.of / x / 1;
function* g() {
  b = o?.yield / x / 1;
}
```

## prints {"mode":"minify"}: code

```
var o={default:8,of:4,yield:2},x=2;var b=o?.default/x/1;b=o?.of/x/1;function*g(){b=o?.yield/x/1}
```

## prints {"mode":"copy"}: code

```
var o = { default: 8, of: 4, yield: 2 }, x = 2;
var b = o?.default / x / 1;
b = o?.of / x / 1;
function* g() {
	b = o?.yield / x / 1;
}

```
