## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,28] ([28,29] )[29,30] {[31,32] var[34,37] name[38,39] =[40,41] {[42,43] name[44,48] :[48,49] num[50,51] }[52,53] ;[53,54] var[56,59] name[60,66] =[67,68] {[69,70] }[70,71] ;[71,72] function[74,82] name[83,86] ([86,87] )[87,88] {[89,90] function[93,101] name[102,110] ([110,111] )[111,112] {[113,114] return[118,124] num[125,127] ;[127,128] }[131,132] var[135,138] name[139,149] =[150,151] {[152,153] }[153,154] ;[154,155] with[158,162] ([163,164] name[164,165] )[165,166] {[167,168] var[172,175] name[176,180] =[181,182] name[183,187] +/-[188,189] num[190,191] ;[191,192] }[195,196] name[199,202] .[202,203] name[203,207] ([207,208] name[208,209] .[209,210] name[210,214] )[214,215] ;[215,216] }[218,219] name[221,224] ([224,225] )[225,226] ;[226,227] }[228,229] name[230,235] ([235,236] )[236,237] ;[237,238] name[239,246] .[246,247] name[247,250] ([250,251] name[251,254] .[254,255] name[255,259] ([259,260] )[260,261] )[261,262] ;[262,263] end=264
```

## parses: tree

```
Program[0,264] sourceType="script"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,229]
    id: Identifier[23,28] name="outer"
    body: BlockStatement[31,229]
      body[0]: VariableDeclaration[34,54] kind="var"
        declarations: VariableDeclarator[38,53]
          id: Identifier[38,39] name="o"
          init: ObjectExpression[42,53]
            properties: Property[44,51] kind="init"
              key: Identifier[44,48] name="kept"
              value: Literal[50,51] value=1 raw="1"
      body[1]: VariableDeclaration[56,72] kind="var"
        declarations: VariableDeclarator[60,71]
          id: Identifier[60,66] name="unused"
          init: ObjectExpression[69,71]
      body[2]: FunctionDeclaration[74,219]
        id: Identifier[83,86] name="foo"
        body: BlockStatement[89,219]
          body[0]: FunctionDeclaration[93,132]
            id: Identifier[102,110] name="notInUse"
            body: BlockStatement[113,132]
              body: ReturnStatement[118,128]
                argument: Literal[125,127] value=24 raw="24"
          body[1]: VariableDeclaration[135,155] kind="var"
            declarations: VariableDeclarator[139,154]
              id: Identifier[139,149] name="alsoUnused"
              init: ObjectExpression[152,154]
          body[2]: WithStatement[158,196]
            object: Identifier[164,165] name="o"
            body: BlockStatement[167,196]
              body: VariableDeclaration[172,192] kind="var"
                declarations: VariableDeclarator[176,191]
                  id: Identifier[176,180] name="kept"
                  init: BinaryExpression[183,191] operator="+"
                    left: Identifier[183,187] name="kept"
                    right: Literal[190,191] value=1 raw="1"
          body[3]: ExpressionStatement[199,216]
            expression: CallExpression[199,215]
              callee: MemberExpression[199,207]
                object: Identifier[199,202] name="log"
                property: Identifier[203,207] name="push"
              arguments: MemberExpression[208,214]
                object: Identifier[208,209] name="o"
                property: Identifier[210,214] name="kept"
      body[3]: ExpressionStatement[221,227]
        expression: CallExpression[221,226]
          callee: Identifier[221,224] name="foo"
  body[2]: ExpressionStatement[230,238]
    expression: CallExpression[230,237]
      callee: Identifier[230,235] name="outer"
  body[3]: ExpressionStatement[239,263]
    expression: CallExpression[239,262]
      callee: MemberExpression[239,250]
        object: Identifier[239,246] name="console"
        property: Identifier[247,250] name="log"
      arguments: CallExpression[251,261]
        callee: MemberExpression[251,259]
          object: Identifier[251,254] name="log"
          property: Identifier[255,259] name="join"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (10:2)
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function outer(){var o={kept:1};function n(){with(o)var kept=kept+1;log.push(o.kept)}n()}outer(),console.log(log.join());
```
