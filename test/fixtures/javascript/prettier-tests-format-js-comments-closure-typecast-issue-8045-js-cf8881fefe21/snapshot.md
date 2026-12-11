## tokenizes: tokens

```
const[0,5] name[6,24] =[25,26] comment[27,90|29,88|27,29]/* ([91,92] name[92,101] )[101,102] ;[102,103] function[105,113] name[114,131] ([131,132] )[132,133] {[134,135] return[138,144] comment[145,208|147,206|145,147]/* ([209,210] name[210,219] )[219,220] ;[220,221] }[222,223] const[225,230] name[231,249] =[250,251] comment[252,315|254,313|252,254]/* ([322,323] name[323,332] )[332,333] ;[333,334] function[336,344] name[345,362] ([362,363] )[363,364] {[365,366] return[369,375] ([376,377] comment[377,440|379,438|377,379]/* ([445,446] name[446,455] )[455,456] )[456,457] ;[457,458] }[459,460] const[462,467] name[468,486] =[487,488] comment[489,552|491,550|489,491]/* ([559,560] name[560,569] )[569,570] ;[570,571] function[573,581] name[582,599] ([599,600] )[600,601] {[602,603] return[606,612] ([613,614] comment[614,677|616,675|614,616]/* ([682,683] name[683,692] )[692,693] )[693,694] ;[694,695] }[696,697] end=698
```

## parses: tree

```
Program[0,698] sourceType="script"
  body[0]: VariableDeclaration[0,103] kind="const"
    declarations: VariableDeclarator[6,102]
      id: Identifier[6,24] name="myLongVariableName"
      init: Identifier[92,101] name="fooBarBaz"
  body[1]: FunctionDeclaration[105,223]
    id: Identifier[114,131] name="jsdocCastInReturn"
    body: BlockStatement[134,223]
      body: ReturnStatement[138,221]
        argument: Identifier[210,219] name="fooBarBaz"
  body[2]: VariableDeclaration[225,334] kind="const"
    declarations: VariableDeclarator[231,333]
      id: Identifier[231,249] name="myLongVariableFoo1"
      init: Identifier[323,332] name="fooBarBaz"
  body[3]: FunctionDeclaration[336,460]
    id: Identifier[345,362] name="jsdocCastInReturn"
    body: BlockStatement[365,460]
      body: ReturnStatement[369,458]
        argument: Identifier[446,455] name="fooBarBaz"
  body[4]: VariableDeclaration[462,571] kind="const"
    declarations: VariableDeclarator[468,570]
      id: Identifier[468,486] name="myLongVariableFoo2"
      init: Identifier[560,569] name="fooBarBaz"
  body[5]: FunctionDeclaration[573,697]
    id: Identifier[582,599] name="jsdocCastInReturn"
    body: BlockStatement[602,697]
      body: ReturnStatement[606,695]
        argument: Identifier[683,692] name="fooBarBaz"
```

## prints {"mode":"beautify"}: code

```
throws: Identifier 'jsdocCastInReturn' has already been declared (10:9)
```
