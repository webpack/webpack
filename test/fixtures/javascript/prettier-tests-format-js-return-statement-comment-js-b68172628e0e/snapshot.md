## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] return[17,23] comment[24,31|26,29|24,26]/* ;[31,32] }[33,34] function[36,44] name[45,46] ([46,47] )[47,48] {[49,50] return[53,59] comment[60,64|62,64|60,62]// ;[67,68] }[69,70] function[72,80] name[81,82] ([82,83] )[83,84] {[85,86] return[89,95] comment[96,100|98,100|96,98]// comment[103,110|105,108|103,105]/* ;[110,111] }[112,113] function[115,123] name[124,125] ([125,126] )[126,127] {[128,129] return[132,138] comment[139,146|141,144|139,141]/* comment[149,153|151,153|149,151]// ;[156,157] }[158,159] function[161,169] name[170,171] ([171,172] )[172,173] {[174,175] return[178,184] name[185,190] comment[197,206|199,206|197,199]// .[213,214] name[214,217] ([217,218] )[218,219] ;[219,220] return[223,229] name[230,235] comment[242,251|244,251|242,244]// ?.[258,260] name[260,263] ([263,264] )[264,265] ;[265,266] }[267,268] function[270,278] name[279,280] ([280,281] )[281,282] {[283,284] return[287,293] ([294,295] name[300,303] comment[310,320|312,320|310,312]// .[327,328] name[328,331] ([331,332] )[332,333] )[336,337] ;[337,338] return[341,347] ([348,349] name[354,357] comment[364,374|366,374|364,366]// ?.[381,383] name[383,386] ([386,387] )[387,388] )[391,392] ;[392,393] }[394,395] name[397,399] ([399,400] function[400,408] name[409,410] ([410,411] )[411,412] {[413,414] return[417,423] ([424,425] name[430,433] comment[440,450|442,450|440,442]// .[457,458] name[458,461] ([461,462] )[462,463] )[466,467] ;[467,468] return[471,477] ([478,479] name[484,487] comment[494,504|496,504|494,496]// ?.[511,513] name[513,516] ([516,517] )[517,518] )[521,522] ;[522,523] }[524,525] )[525,526] ;[526,527] end=528
```

## parses: tree

```
Program[0,528] sourceType="script"
  body[0]: FunctionDeclaration[0,34]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,34]
      body: ReturnStatement[17,32]
  body[1]: FunctionDeclaration[36,70]
    id: Identifier[45,46] name="f"
    body: BlockStatement[49,70]
      body: ReturnStatement[53,68]
  body[2]: FunctionDeclaration[72,113]
    id: Identifier[81,82] name="f"
    body: BlockStatement[85,113]
      body: ReturnStatement[89,111]
  body[3]: FunctionDeclaration[115,159]
    id: Identifier[124,125] name="f"
    body: BlockStatement[128,159]
      body: ReturnStatement[132,157]
  body[4]: FunctionDeclaration[161,268]
    id: Identifier[170,171] name="x"
    body: BlockStatement[174,268]
      body[0]: ReturnStatement[178,220]
        argument: CallExpression[185,219]
          callee: MemberExpression[185,217]
            object: Identifier[185,190] name="func2"
            property: Identifier[214,217] name="bar"
      body[1]: ReturnStatement[223,266]
        argument: ChainExpression[230,265]
          expression: CallExpression[230,265]
            callee: MemberExpression[230,263] optional
              object: Identifier[230,235] name="func2"
              property: Identifier[260,263] name="bar"
  body[5]: FunctionDeclaration[270,395]
    id: Identifier[279,280] name="f"
    body: BlockStatement[283,395]
      body[0]: ReturnStatement[287,338]
        argument: CallExpression[300,333]
          callee: MemberExpression[300,331]
            object: Identifier[300,303] name="foo"
            property: Identifier[328,331] name="bar"
      body[1]: ReturnStatement[341,393]
        argument: ChainExpression[354,388]
          expression: CallExpression[354,388]
            callee: MemberExpression[354,386] optional
              object: Identifier[354,357] name="foo"
              property: Identifier[383,386] name="bar"
  body[6]: ExpressionStatement[397,527]
    expression: CallExpression[397,526]
      callee: Identifier[397,399] name="fn"
      arguments: FunctionExpression[400,525]
        id: Identifier[409,410] name="f"
        body: BlockStatement[413,525]
          body[0]: ReturnStatement[417,468]
            argument: CallExpression[430,463]
              callee: MemberExpression[430,461]
                object: Identifier[430,433] name="foo"
                property: Identifier[458,461] name="bar"
          body[1]: ReturnStatement[471,523]
            argument: ChainExpression[484,518]
              expression: CallExpression[484,518]
                callee: MemberExpression[484,516] optional
                  object: Identifier[484,487] name="foo"
                  property: Identifier[513,516] name="bar"
```

## prints {"mode":"beautify"}: code

```
throws: Identifier 'f' has already been declared (5:9)
```
