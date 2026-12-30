## tokenizes: tokens

```
var[0,3] name[4,11] =[12,13] num[14,16] ,[16,17] name[18,19] =[20,21] num[22,25] ,[25,26] name[27,28] =[29,30] num[31,33] ,[33,34] name[35,36] =[37,38] num[39,40] ;[40,41] function[42,50] name[51,53] ([53,54] name[54,57] )[57,58] {[59,60] function[61,69] name[70,72] ([72,73] name[73,76] )[76,77] {[78,79] function[80,88] name[89,91] ([91,92] )[92,93] {[94,95] }[95,96] function[97,105] name[106,108] ([108,109] name[109,119] )[119,120] {[121,122] }[122,123] }[124,125] function[126,134] name[135,137] ([137,138] )[138,139] {[140,141] function[142,150] name[151,153] ([153,154] name[154,164] ,[164,165] name[166,177] )[177,178] {[179,180] for[181,184] ([185,186] var[186,189] name[190,197] =[198,199] num[200,201] ;[201,202] num[203,204] &&[205,207] num[208,209] ;[209,210] ++/--[211,213] name[213,220] )[220,221] num[222,223] ;[223,224] }[225,226] var[227,230] name[231,234] =[235,236] name[237,239] ([239,240] )[240,241] ;[241,242] }[243,244] var[245,248] name[249,258] =[259,260] name[261,263] ([263,264] )[264,265] ;[265,266] function[267,275] name[276,279] ([279,280] name[280,287] )[287,288] {[289,290] name[291,292] _=[293,295] name[296,297] ;[297,298] }[299,300] var[301,304] name[305,310] =[311,312] name[313,316] ([316,317] )[317,318] ;[318,319] }[320,321] var[322,325] name[326,329] =[330,331] name[332,334] ([334,335] num[335,336] )[336,337] ;[337,338] name[339,346] .[346,347] name[347,350] ([350,351] name[351,352] )[352,353] ;[353,354] end=355
```

## parses: tree

```
Program[0,355] sourceType="script"
  body[0]: VariableDeclaration[0,41] kind="var"
    declarations[0]: VariableDeclarator[4,16]
      id: Identifier[4,11] name="_calls_"
      init: Literal[14,16] value=10 raw="10"
    declarations[1]: VariableDeclarator[18,25]
      id: Identifier[18,19] name="a"
      init: Literal[22,25] value=100 raw="100"
    declarations[2]: VariableDeclarator[27,33]
      id: Identifier[27,28] name="b"
      init: Literal[31,33] value=10 raw="10"
    declarations[3]: VariableDeclarator[35,40]
      id: Identifier[35,36] name="c"
      init: Literal[39,40] value=0 raw="0"
  body[1]: FunctionDeclaration[42,321]
    id: Identifier[51,53] name="f0"
    params: Identifier[54,57] name="a_2"
    body: BlockStatement[59,321]
      body[0]: FunctionDeclaration[61,125]
        id: Identifier[70,72] name="f1"
        params: Identifier[73,76] name="a_2"
        body: BlockStatement[78,125]
          body[0]: FunctionDeclaration[80,96]
            id: Identifier[89,91] name="f2"
            body: BlockStatement[94,96]
          body[1]: FunctionDeclaration[97,123]
            id: Identifier[106,108] name="f3"
            params: Identifier[109,119] name="Infinity_1"
            body: BlockStatement[121,123]
      body[1]: FunctionDeclaration[126,244]
        id: Identifier[135,137] name="f5"
        body: BlockStatement[140,244]
          body[0]: FunctionDeclaration[142,226]
            id: Identifier[151,153] name="f6"
            params[0]: Identifier[154,164] name="parseInt_2"
            params[1]: Identifier[166,177] name="arguments_1"
            body: BlockStatement[179,226]
              body: ForStatement[181,224]
                init: VariableDeclaration[186,201] kind="var"
                  declarations: VariableDeclarator[190,201]
                    id: Identifier[190,197] name="brake10"
                    init: Literal[200,201] value=5 raw="5"
                test: LogicalExpression[203,209] operator="&&"
                  left: Literal[203,204] value=0 raw="0"
                  right: Literal[208,209] value=0 raw="0"
                update: UpdateExpression[211,220] prefix operator="--"
                  argument: Identifier[213,220] name="brake10"
                body: ExpressionStatement[222,224]
                  expression: Literal[222,223] value=0 raw="0"
          body[1]: VariableDeclaration[227,242] kind="var"
            declarations: VariableDeclarator[231,241]
              id: Identifier[231,234] name="b_1"
              init: CallExpression[237,241]
                callee: Identifier[237,239] name="f6"
      body[2]: VariableDeclaration[245,266] kind="var"
        declarations: VariableDeclarator[249,265]
          id: Identifier[249,258] name="arguments"
          init: CallExpression[261,265]
            callee: Identifier[261,263] name="f5"
      body[3]: FunctionDeclaration[267,300]
        id: Identifier[276,279] name="f11"
        params: Identifier[280,287] name="a_2_1_2"
        body: BlockStatement[289,300]
          body: ExpressionStatement[291,298]
            expression: AssignmentExpression[291,297] operator="+="
              left: Identifier[291,292] name="b"
              right: Identifier[296,297] name="a"
      body[4]: VariableDeclaration[301,319] kind="var"
        declarations: VariableDeclarator[305,318]
          id: Identifier[305,310] name="a_1_2"
          init: CallExpression[313,318]
            callee: Identifier[313,316] name="f11"
  body[2]: VariableDeclaration[322,338] kind="var"
    declarations: VariableDeclarator[326,337]
      id: Identifier[326,329] name="a_2"
      init: CallExpression[332,337]
        callee: Identifier[332,334] name="f0"
        arguments: Literal[335,336] value=0 raw="0"
  body[3]: ExpressionStatement[339,354]
    expression: CallExpression[339,353]
      callee: MemberExpression[339,350]
        object: Identifier[339,346] name="console"
        property: Identifier[347,350] name="log"
      arguments: Identifier[351,352] name="b"
```

## prints {"mode":"beautify"}: code

```
throws: Binding arguments in strict mode (13:4)
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var _calls_=10,a=100,b=10,c=0;function f0(f){b+=a}var a_2=f0(0);console.log(b);
```
