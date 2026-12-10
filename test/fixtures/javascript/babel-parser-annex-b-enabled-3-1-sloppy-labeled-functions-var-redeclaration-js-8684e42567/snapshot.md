## tokenizes: tokens

```
name[0,1] :[1,2] function[3,11] name[12,13] ([13,14] )[14,15] {[16,17] }[17,18] var[19,22] name[23,24] ;[24,25] var[26,29] name[30,31] ;[31,32] name[33,34] :[34,35] function[36,44] name[45,46] ([46,47] )[47,48] {[49,50] }[50,51] name[52,53] :[53,54] function[55,63] name[64,65] ([65,66] )[66,67] {[68,69] }[69,70] function[71,79] name[80,81] ([81,82] )[82,83] {[84,85] }[85,86] function[87,95] name[96,97] ([97,98] )[98,99] {[100,101] name[102,103] :[103,104] function[105,113] name[114,115] ([115,116] )[116,117] {[118,119] }[119,120] var[121,124] name[125,126] ;[126,127] }[128,129] end=130
```

## parses: tree

```
Program[0,130] sourceType="script"
  body[0]: LabeledStatement[0,18]
    label: Identifier[0,1] name="l"
    body: FunctionDeclaration[3,18]
      id: Identifier[12,13] name="f"
      body: BlockStatement[16,18]
  body[1]: VariableDeclaration[19,25] kind="var"
    declarations: VariableDeclarator[23,24]
      id: Identifier[23,24] name="f"
  body[2]: VariableDeclaration[26,32] kind="var"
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
  body[5]: FunctionDeclaration[71,86]
    id: Identifier[80,81] name="h"
    body: BlockStatement[84,86]
  body[6]: FunctionDeclaration[87,129]
    id: Identifier[96,97] name="k"
    body: BlockStatement[100,129]
      body[0]: LabeledStatement[102,120]
        label: Identifier[102,103] name="l"
        body: FunctionDeclaration[105,120]
          id: Identifier[114,115] name="f"
          body: BlockStatement[118,120]
      body[1]: VariableDeclaration[121,127] kind="var"
        declarations: VariableDeclarator[125,126]
          id: Identifier[125,126] name="f"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:3)
```
