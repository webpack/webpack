## tokenizes: tokens

```
{[0,1] name[2,3] :[3,4] function[5,13] name[14,15] ([15,16] )[16,17] {[18,19] }[19,20] function[21,29] name[30,31] ([31,32] )[32,33] {[34,35] }[35,36] }[37,38] {[39,40] name[41,42] :[42,43] function[44,52] name[53,54] ([54,55] )[55,56] {[57,58] }[58,59] name[60,61] :[61,62] function[63,71] name[72,73] ([73,74] )[74,75] {[76,77] }[77,78] }[79,80] switch[81,87] ([88,89] num[89,90] )[90,91] {[92,93] case[94,98] num[99,100] :[100,101] name[102,103] :[103,104] function[105,113] name[114,115] ([115,116] )[116,117] {[118,119] }[119,120] case[121,125] num[126,127] :[127,128] function[129,137] name[138,139] ([139,140] )[140,141] {[142,143] }[143,144] }[145,146] end=147
```

## parses: tree

```
Program[0,147] sourceType="script"
  body[0]: BlockStatement[0,38]
    body[0]: LabeledStatement[2,20]
      label: Identifier[2,3] name="l"
      body: FunctionDeclaration[5,20]
        id: Identifier[14,15] name="f"
        body: BlockStatement[18,20]
    body[1]: FunctionDeclaration[21,36]
      id: Identifier[30,31] name="f"
      body: BlockStatement[34,36]
  body[1]: BlockStatement[39,80]
    body[0]: LabeledStatement[41,59]
      label: Identifier[41,42] name="l"
      body: FunctionDeclaration[44,59]
        id: Identifier[53,54] name="g"
        body: BlockStatement[57,59]
    body[1]: LabeledStatement[60,78]
      label: Identifier[60,61] name="l"
      body: FunctionDeclaration[63,78]
        id: Identifier[72,73] name="g"
        body: BlockStatement[76,78]
  body[2]: SwitchStatement[81,146]
    discriminant: Literal[89,90] value=0 raw="0"
    cases[0]: SwitchCase[94,120]
      test: Literal[99,100] value=1 raw="1"
      consequent: LabeledStatement[102,120]
        label: Identifier[102,103] name="l"
        body: FunctionDeclaration[105,120]
          id: Identifier[114,115] name="h"
          body: BlockStatement[118,120]
    cases[1]: SwitchCase[121,144]
      test: Literal[126,127] value=2 raw="2"
      consequent: FunctionDeclaration[129,144]
        id: Identifier[138,139] name="h"
        body: BlockStatement[142,144]
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:5)
```
