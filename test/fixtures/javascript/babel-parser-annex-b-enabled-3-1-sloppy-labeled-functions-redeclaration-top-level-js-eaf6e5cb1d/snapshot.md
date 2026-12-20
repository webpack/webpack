## tokenizes: tokens

```
name[0,1] :[1,2] function[3,11] name[12,13] ([13,14] )[14,15] {[16,17] }[17,18] name[19,22] name[23,24] ;[24,25] name[26,29] name[30,31] ;[31,32] name[33,34] :[34,35] function[36,44] name[45,46] ([46,47] )[47,48] {[49,50] }[50,51] name[52,53] :[53,54] function[55,63] name[64,65] ([65,66] )[66,67] {[68,69] }[69,70] class[71,76] name[77,78] {[79,80] }[80,81] name[82,83] :[83,84] function[85,93] name[94,95] ([95,96] )[96,97] {[98,99] }[99,100] const[101,106] name[107,108] =[109,110] num[111,112] ;[112,113] end=114
```

## parses: tree

```
Program[0,114] sourceType="script"
  body[0]: LabeledStatement[0,18]
    label: Identifier[0,1] name="l"
    body: FunctionDeclaration[3,18]
      id: Identifier[12,13] name="f"
      body: BlockStatement[16,18]
  body[1]: VariableDeclaration[19,25] kind="let"
    declarations: VariableDeclarator[23,24]
      id: Identifier[23,24] name="f"
  body[2]: VariableDeclaration[26,32] kind="let"
    declarations: VariableDeclarator[30,31]
      id: Identifier[30,31] name="g"
  body[3]: LabeledStatement[33,51]
    label: Identifier[33,34] name="l"
    body: FunctionDeclaration[36,51]
      id: Identifier[45,46] name="g"
      body: BlockStatement[49,51]
  body[4]: LabeledStatement[52,70]
    label: Identifier[52,53] name="l"
    body: FunctionDeclaration[55,70]
      id: Identifier[64,65] name="h"
      body: BlockStatement[68,70]
  body[5]: ClassDeclaration[71,81]
    id: Identifier[77,78] name="h"
    body: ClassBody[79,81]
  body[6]: LabeledStatement[82,100]
    label: Identifier[82,83] name="l"
    body: FunctionDeclaration[85,100]
      id: Identifier[94,95] name="i"
      body: BlockStatement[98,100]
  body[7]: VariableDeclaration[101,113] kind="const"
    declarations: VariableDeclarator[107,112]
      id: Identifier[107,108] name="i"
      init: Literal[111,112] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:3)
```
