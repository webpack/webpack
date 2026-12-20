## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] num[15,16] <</>>/>>>[17,19] num[20,21] ;[21,22] const[23,28] name[29,35] =[36,37] num[38,39] <</>>/>>>[40,42] num[43,44] ;[44,45] const[46,51] name[52,58] =[59,60] num[61,62] <</>>/>>>[63,65] num[66,67] ;[67,68] const[70,75] name[76,79] =[80,81] name[82,88] |[89,90] name[91,97] |[98,99] name[100,106] ;[106,107] end=108
```

## parses: tree

```
Program[0,108] sourceType="module"
  body[0]: VariableDeclaration[0,22] kind="const"
    declarations: VariableDeclarator[6,21]
      id: Identifier[6,12] name="FLAG_A"
      init: BinaryExpression[15,21] operator="<<"
        left: Literal[15,16] value=1 raw="1"
        right: Literal[20,21] value=0 raw="0"
  body[1]: VariableDeclaration[23,45] kind="const"
    declarations: VariableDeclarator[29,44]
      id: Identifier[29,35] name="FLAG_B"
      init: BinaryExpression[38,44] operator="<<"
        left: Literal[38,39] value=1 raw="1"
        right: Literal[43,44] value=1 raw="1"
  body[2]: VariableDeclaration[46,68] kind="const"
    declarations: VariableDeclarator[52,67]
      id: Identifier[52,58] name="FLAG_C"
      init: BinaryExpression[61,67] operator="<<"
        left: Literal[61,62] value=1 raw="1"
        right: Literal[66,67] value=2 raw="2"
  body[3]: VariableDeclaration[70,107] kind="const"
    declarations: VariableDeclarator[76,106]
      id: Identifier[76,79] name="all"
      init: BinaryExpression[82,106] operator="|"
        left: BinaryExpression[82,97] operator="|"
          left: Identifier[82,88] name="FLAG_A"
          right: Identifier[91,97] name="FLAG_B"
        right: Identifier[100,106] name="FLAG_C"
```

## prints {"mode":"beautify"}: code

```
const FLAG_A = 1 << 0;
const FLAG_B = 1 << 1;
const FLAG_C = 1 << 2;

const all = FLAG_A | FLAG_B | FLAG_C;
```

## prints {"mode":"minify"}: code

```
const FLAG_A=1<<0;const FLAG_B=1<<1;const FLAG_C=1<<2;const all=FLAG_A|FLAG_B|FLAG_C;
```

## prints {"mode":"copy"}: code

```
const FLAG_A = 1 << 0;
const FLAG_B = 1 << 1;
const FLAG_C = 1 << 2;

const all = FLAG_A | FLAG_B | FLAG_C;

```
