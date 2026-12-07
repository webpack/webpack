## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[16,19] name[20,26] =[27,28] num[29,30] ;[30,31] var[33,36] name[37,48] =[49,50] num[51,52] ;[52,53] var[55,58] name[59,66] =[67,68] num[69,71]=0n ;[71,72] var[74,77] name[78,85] =[86,87] num[88,90]=8n ;[90,91] function[93,101] name[102,110] ([110,111] name[111,116] )[116,117] {[118,119] if[122,124] ([125,126] ([126,127] name[127,132] .[132,133] name[133,137] &[138,139] name[140,151] )[151,152] ==/!=/===/!==[153,156] name[157,163] )[163,164] {[165,166] name[170,175] ([175,176] name[176,181] )[181,182] ;[182,183] }[186,187] else[188,192] {[193,194] name[198,202] ([202,203] name[203,208] )[208,209] ;[209,210] }[213,214] return[217,223] ([224,225] name[225,230] .[230,231] name[231,236] &[237,238] name[239,250] )[250,251] ==/!=/===/!==[252,255] name[256,262] ;[262,263] }[265,266] function[268,276] name[277,288] ([288,289] name[289,294] )[294,295] {[296,297] return[300,306] ([307,308] name[308,313] .[313,314] name[314,319] &[320,321] name[322,329] )[329,330] ==/!=/===/!==[331,334] name[335,342] ;[342,343] }[345,346] name[348,354] .[354,355] name[355,362] =[363,364] {[365,366] name[367,375] :[375,376] name[377,385] ,[385,386] name[387,398] :[398,399] name[400,411] }[412,413] ;[413,414] }[415,416] )[416,417] ([417,418] )[418,419] ;[419,420] end=421
```

## parses: tree

```
Program[0,421] sourceType="module"
  body: ExpressionStatement[0,420]
    expression: CallExpression[0,419]
      callee: FunctionExpression[1,416]
        body: BlockStatement[13,416]
          body[0]: VariableDeclaration[16,31] kind="var"
            declarations: VariableDeclarator[20,30]
              id: Identifier[20,26] name="NoMode"
              init: Literal[29,30] value=0 raw="0"
          body[1]: VariableDeclaration[33,53] kind="var"
            declarations: VariableDeclarator[37,52]
              id: Identifier[37,48] name="ProfileMode"
              init: Literal[51,52] value=8 raw="8"
          body[2]: VariableDeclaration[55,72] kind="var"
            declarations: VariableDeclarator[59,71]
              id: Identifier[59,66] name="BigZero"
              init: Literal[69,71] value=0n raw="0n"
          body[3]: VariableDeclaration[74,91] kind="var"
            declarations: VariableDeclarator[78,90]
              id: Identifier[78,85] name="BigMode"
              init: Literal[88,90] value=8n raw="8n"
          body[4]: FunctionDeclaration[93,266]
            id: Identifier[102,110] name="profiles"
            params: Identifier[111,116] name="fiber"
            body: BlockStatement[118,266]
              body[0]: IfStatement[122,214]
                test: BinaryExpression[126,163] operator="!=="
                  left: BinaryExpression[127,151] operator="&"
                    left: MemberExpression[127,137]
                      object: Identifier[127,132] name="fiber"
                      property: Identifier[133,137] name="mode"
                    right: Identifier[140,151] name="ProfileMode"
                  right: Identifier[157,163] name="NoMode"
                consequent: BlockStatement[165,187]
                  body: ExpressionStatement[170,183]
                    expression: CallExpression[170,182]
                      callee: Identifier[170,175] name="start"
                      arguments: Identifier[176,181] name="fiber"
                alternate: BlockStatement[193,214]
                  body: ExpressionStatement[198,210]
                    expression: CallExpression[198,209]
                      callee: Identifier[198,202] name="stop"
                      arguments: Identifier[203,208] name="fiber"
              body[1]: ReturnStatement[217,263]
                argument: BinaryExpression[224,262] operator="==="
                  left: BinaryExpression[225,250] operator="&"
                    left: MemberExpression[225,236]
                      object: Identifier[225,230] name="fiber"
                      property: Identifier[231,236] name="lanes"
                    right: Identifier[239,250] name="ProfileMode"
                  right: Identifier[256,262] name="NoMode"
          body[5]: FunctionDeclaration[268,346]
            id: Identifier[277,288] name="bigProfiles"
            params: Identifier[289,294] name="fiber"
            body: BlockStatement[296,346]
              body: ReturnStatement[300,343]
                argument: BinaryExpression[307,342] operator="==="
                  left: BinaryExpression[308,329] operator="&"
                    left: MemberExpression[308,319]
                      object: Identifier[308,313] name="fiber"
                      property: Identifier[314,319] name="lanes"
                    right: Identifier[322,329] name="BigMode"
                  right: Identifier[335,342] name="BigZero"
          body[6]: ExpressionStatement[348,414]
            expression: AssignmentExpression[348,413] operator="="
              left: MemberExpression[348,362]
                object: Identifier[348,354] name="module"
                property: Identifier[355,362] name="exports"
              right: ObjectExpression[365,413]
                properties[0]: Property[367,385] kind="init"
                  key: Identifier[367,375] name="profiles"
                  value: Identifier[377,385] name="profiles"
                properties[1]: Property[387,411] kind="init"
                  key: Identifier[387,398] name="bigProfiles"
                  value: Identifier[400,411] name="bigProfiles"
```

## prints {"mode":"minify"}: code

```
(function(){var NoMode=0;var ProfileMode=8;var BigZero=0n;var BigMode=8n;function profiles(fiber){if((fiber.mode&ProfileMode)!==NoMode){start(fiber)}else{stop(fiber)}return(fiber.lanes&ProfileMode)===NoMode}function bigProfiles(fiber){return(fiber.lanes&BigMode)===BigZero}module.exports={profiles:profiles,bigProfiles:bigProfiles}})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(){var BigZero=0n,BigMode=8n;module.exports={profiles:function(fiber){fiber.mode&8?start(fiber):stop(fiber);return!(fiber.lanes&8)},bigProfiles:function(fiber){return(fiber.lanes&BigMode)===BigZero}}}();
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
!function(){var BigZero=0n,BigMode=8n;module.exports={profiles:function(fiber){fiber.mode&8?start(fiber):stop(fiber);return!(fiber.lanes&8)},bigProfiles:function(fiber){return(fiber.lanes&BigMode)===BigZero}}}();
```
