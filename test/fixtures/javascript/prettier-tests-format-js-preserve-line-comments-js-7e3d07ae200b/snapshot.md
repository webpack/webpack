## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] const[17,22] name[23,24] =[25,26] num[27,28] ;[28,29] comment[30,40|32,40|30,32]// return[44,50] name[51,52] ;[52,53] }[54,55] function[57,65] name[66,67] ([67,68] )[68,69] {[70,71] const[74,79] name[80,81] =[82,83] num[84,85] ;[85,86] comment[87,100|89,98|87,89]/* return[104,110] name[111,112] ;[112,113] }[114,115] function[117,125] name[126,127] ([127,128] )[128,129] {[130,131] const[134,139] name[140,141] =[142,143] num[144,145] ;[145,146] comment[147,160|149,158|147,149]/* comment[161,174|163,172|161,163]/* return[178,184] name[185,186] ;[186,187] }[188,189] function[191,199] name[200,201] ([201,202] )[202,203] {[204,205] const[208,213] name[214,215] =[216,217] num[218,219] ;[219,220] comment[221,234|223,232|221,223]/* comment[235,248|237,246|235,237]/* comment[249,259|251,259|249,251]// return[262,268] name[269,270] ;[270,271] }[272,273] function[275,283] name[284,285] ([285,286] )[286,287] {[288,289] const[292,297] name[298,299] =[300,301] num[302,303] ;[303,304] comment[305,318|307,316|305,307]/* comment[319,332|321,330|319,321]/* comment[333,343|335,343|333,335]// return[347,353] name[354,355] ;[355,356] }[357,358] end=359
```

## parses: tree

```
Program[0,359] sourceType="script"
  body[0]: FunctionDeclaration[0,55]
    id: Identifier[9,10] name="a"
    body: BlockStatement[13,55]
      body[0]: VariableDeclaration[17,29] kind="const"
        declarations: VariableDeclarator[23,28]
          id: Identifier[23,24] name="a"
          init: Literal[27,28] value=5 raw="5"
      body[1]: ReturnStatement[44,53]
        argument: Identifier[51,52] name="a"
  body[1]: FunctionDeclaration[57,115]
    id: Identifier[66,67] name="a"
    body: BlockStatement[70,115]
      body[0]: VariableDeclaration[74,86] kind="const"
        declarations: VariableDeclarator[80,85]
          id: Identifier[80,81] name="a"
          init: Literal[84,85] value=5 raw="5"
      body[1]: ReturnStatement[104,113]
        argument: Identifier[111,112] name="a"
  body[2]: FunctionDeclaration[117,189]
    id: Identifier[126,127] name="a"
    body: BlockStatement[130,189]
      body[0]: VariableDeclaration[134,146] kind="const"
        declarations: VariableDeclarator[140,145]
          id: Identifier[140,141] name="a"
          init: Literal[144,145] value=5 raw="5"
      body[1]: ReturnStatement[178,187]
        argument: Identifier[185,186] name="a"
  body[3]: FunctionDeclaration[191,273]
    id: Identifier[200,201] name="a"
    body: BlockStatement[204,273]
      body[0]: VariableDeclaration[208,220] kind="const"
        declarations: VariableDeclarator[214,219]
          id: Identifier[214,215] name="a"
          init: Literal[218,219] value=5 raw="5"
      body[1]: ReturnStatement[262,271]
        argument: Identifier[269,270] name="a"
  body[4]: FunctionDeclaration[275,358]
    id: Identifier[284,285] name="a"
    body: BlockStatement[288,358]
      body[0]: VariableDeclaration[292,304] kind="const"
        declarations: VariableDeclarator[298,303]
          id: Identifier[298,299] name="a"
          init: Literal[302,303] value=5 raw="5"
      body[1]: ReturnStatement[347,356]
        argument: Identifier[354,355] name="a"
```

## prints {"mode":"beautify"}: code

```
throws: Identifier 'a' has already been declared (7:9)
```
