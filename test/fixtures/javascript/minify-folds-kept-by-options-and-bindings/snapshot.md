## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] )[28,29] {[30,31] name[33,36] .[36,37] name[37,41] ([41,42] string[42,48|43,47]="load" )[48,49] ;[49,50] return[52,58] num[59,60] ;[60,61] }[62,63] function[64,72] name[73,77] ([77,78] name[78,79] ,[79,80] name[81,82] )[82,83] {[84,85] return[87,93] [[94,95] name[95,96] ,[96,97] name[98,99] ][99,100] ;[100,101] }[102,103] function[104,112] name[113,119] ([119,120] )[120,121] {[122,123] const[125,130] name[131,132] =[133,134] name[135,139] ([139,140] )[140,141] ;[141,142] return[144,150] ([151,152] ([152,153] name[153,154] )[154,155] =>[156,158] ([159,160] ([160,161] name[161,162] )[162,163] =>[164,166] name[167,168] +/-[169,170] num[171,172] )[172,173] ([173,174] name[174,175] )[175,176] )[176,177] ([177,178] name[178,179] )[179,180] ;[180,181] }[182,183] function[184,192] name[193,199] ([199,200] name[200,201] )[201,202] {[203,204] var[206,209] name[210,211] ;[211,212] switch[214,220] ([221,222] name[222,223] )[223,224] {[225,226] case[229,233] num[234,235] :[235,236] name[240,241] =[242,243] num[244,245] ;[245,246] break[250,255] ;[255,256] comment[259,277|261,277|259,261]// default[280,287] :[287,288] name[292,293] =[294,295] num[296,297] ;[297,298] }[300,301] return[303,309] name[310,311] ;[311,312] }[313,314] var[315,318] name[319,326] ;[326,327] try[328,331] {[332,333] name[335,342] =[343,344] ([345,346] function[346,354] ([355,356] )[356,357] {[358,359] const[362,367] name[368,369] =[370,371] name[372,376] ([376,377] )[377,378] ;[378,379] return[382,388] ([389,390] )[390,391] =>[392,394] name[395,396] ++/--[396,398] ;[398,399] }[401,402] )[402,403] ([403,404] )[404,405] ([405,406] )[406,407] ;[407,408] }[409,410] catch[411,416] ([417,418] name[418,423] )[423,424] {[425,426] name[428,435] =[436,437] name[438,443] .[443,444] name[444,448] ;[448,449] }[450,451] var[452,455] name[456,462] =[463,464] ([465,466] function[466,474] ([475,476] )[476,477] {[478,479] var[481,484] name[485,486] =[487,488] name[489,493] ([493,494] )[494,495] ;[495,496] return[498,504] name[505,509] ([509,510] name[510,511] ,[511,512] name[513,514] )[514,515] ;[515,516] }[517,518] )[518,519] ([519,520] )[520,521] ;[521,522] name[523,530] .[530,531] name[531,534] ([534,535] name[535,541] ([541,542] )[542,543] ,[543,544] name[545,551] ([551,552] )[552,553] ,[553,554] name[555,561] ([561,562] num[562,563] )[563,564] ,[564,565] name[566,572] ([572,573] num[573,574] )[574,575] ,[575,576] name[577,584] ,[584,585] name[586,592] ,[592,593] name[594,597] .[597,598] name[598,602] ([602,603] )[603,604] )[604,605] ;[605,606] end=607
```

## parses: tree

```
Program[0,607] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,63]
    id: Identifier[23,27] name="load"
    body: BlockStatement[30,63]
      body[0]: ExpressionStatement[33,50]
        expression: CallExpression[33,49]
          callee: MemberExpression[33,41]
            object: Identifier[33,36] name="log"
            property: Identifier[37,41] name="push"
          arguments: Literal[42,48] value="load" raw="\"load\""
      body[1]: ReturnStatement[52,61]
        argument: Literal[59,60] value=5 raw="5"
  body[2]: FunctionDeclaration[64,103]
    id: Identifier[73,77] name="pair"
    params[0]: Identifier[78,79] name="a"
    params[1]: Identifier[81,82] name="b"
    body: BlockStatement[84,103]
      body: ReturnStatement[87,101]
        argument: ArrayExpression[94,100]
          elements[0]: Identifier[95,96] name="a"
          elements[1]: Identifier[98,99] name="b"
  body[3]: FunctionDeclaration[104,183]
    id: Identifier[113,119] name="nested"
    body: BlockStatement[122,183]
      body[0]: VariableDeclaration[125,142] kind="const"
        declarations: VariableDeclarator[131,141]
          id: Identifier[131,132] name="x"
          init: CallExpression[135,141]
            callee: Identifier[135,139] name="load"
      body[1]: ReturnStatement[144,181]
        argument: CallExpression[151,180]
          callee: ArrowFunctionExpression[152,176] expression
            params: Identifier[153,154] name="a"
            body: CallExpression[159,176]
              callee: ArrowFunctionExpression[160,172] expression
                params: Identifier[161,162] name="b"
                body: BinaryExpression[167,172] operator="+"
                  left: Identifier[167,168] name="b"
                  right: Literal[171,172] value=1 raw="1"
              arguments: Identifier[174,175] name="a"
          arguments: Identifier[178,179] name="x"
  body[4]: FunctionDeclaration[184,314]
    id: Identifier[193,199] name="chosen"
    params: Identifier[200,201] name="w"
    body: BlockStatement[203,314]
      body[0]: VariableDeclaration[206,212] kind="var"
        declarations: VariableDeclarator[210,211]
          id: Identifier[210,211] name="u"
      body[1]: SwitchStatement[214,301]
        discriminant: Identifier[222,223] name="w"
        cases[0]: SwitchCase[229,256]
          test: Literal[234,235] value=1 raw="1"
          consequent[0]: ExpressionStatement[240,246]
            expression: AssignmentExpression[240,245] operator="="
              left: Identifier[240,241] name="u"
              right: Literal[244,245] value=1 raw="1"
          consequent[1]: BreakStatement[250,256]
        cases[1]: SwitchCase[280,298]
          consequent: ExpressionStatement[292,298]
            expression: AssignmentExpression[292,297] operator="="
              left: Identifier[292,293] name="u"
              right: Literal[296,297] value=2 raw="2"
      body[2]: ReturnStatement[303,312]
        argument: Identifier[310,311] name="u"
  body[5]: VariableDeclaration[315,327] kind="var"
    declarations: VariableDeclarator[319,326]
      id: Identifier[319,326] name="written"
  body[6]: TryStatement[328,451]
    block: BlockStatement[332,410]
      body: ExpressionStatement[335,408]
        expression: AssignmentExpression[335,407] operator="="
          left: Identifier[335,342] name="written"
          right: CallExpression[345,407]
            callee: CallExpression[345,405]
              callee: FunctionExpression[346,402]
                body: BlockStatement[358,402]
                  body[0]: VariableDeclaration[362,379] kind="const"
                    declarations: VariableDeclarator[368,378]
                      id: Identifier[368,369] name="x"
                      init: CallExpression[372,378]
                        callee: Identifier[372,376] name="load"
                  body[1]: ReturnStatement[382,399]
                    argument: ArrowFunctionExpression[389,398] expression
                      body: UpdateExpression[395,398] operator="++"
                        argument: Identifier[395,396] name="x"
    handler: CatchClause[411,451]
      param: Identifier[418,423] name="error"
      body: BlockStatement[425,451]
        body: ExpressionStatement[428,449]
          expression: AssignmentExpression[428,448] operator="="
            left: Identifier[428,435] name="written"
            right: MemberExpression[438,448]
              object: Identifier[438,443] name="error"
              property: Identifier[444,448] name="name"
  body[7]: VariableDeclaration[452,522] kind="var"
    declarations: VariableDeclarator[456,521]
      id: Identifier[456,462] name="paired"
      init: CallExpression[465,521]
        callee: FunctionExpression[466,518]
          body: BlockStatement[478,518]
            body[0]: VariableDeclaration[481,496] kind="var"
              declarations: VariableDeclarator[485,495]
                id: Identifier[485,486] name="x"
                init: CallExpression[489,495]
                  callee: Identifier[489,493] name="load"
            body[1]: ReturnStatement[498,516]
              argument: CallExpression[505,515]
                callee: Identifier[505,509] name="pair"
                arguments[0]: Identifier[510,511] name="x"
                arguments[1]: Identifier[513,514] name="x"
  body[8]: ExpressionStatement[523,606]
    expression: CallExpression[523,605]
      callee: MemberExpression[523,534]
        object: Identifier[523,530] name="console"
        property: Identifier[531,534] name="log"
      arguments[0]: CallExpression[535,543]
        callee: Identifier[535,541] name="nested"
      arguments[1]: CallExpression[545,553]
        callee: Identifier[545,551] name="nested"
      arguments[2]: CallExpression[555,564]
        callee: Identifier[555,561] name="chosen"
        arguments: Literal[562,563] value=1 raw="1"
      arguments[3]: CallExpression[566,575]
        callee: Identifier[566,572] name="chosen"
        arguments: Literal[573,574] value=2 raw="2"
      arguments[4]: Identifier[577,584] name="written"
      arguments[5]: Identifier[586,592] name="paired"
      arguments[6]: CallExpression[594,604]
        callee: MemberExpression[594,602]
          object: Identifier[594,597] name="log"
          property: Identifier[598,602] name="join"
```

## prints {"mode":"minify"}: code

```
var log=[];function load(){log.push("load");return 5}function pair(a,b){return[a,b]}function nested(){const x=load();return(a=>(b=>b+1)(a))(x)}function chosen(w){var u;switch(w){case 1:u=1;break;default:u=2}return u}var written;try{written=function(){const x=load();return()=>x++}()()}catch(error){written=error.name}var paired=function(){var x=load();return pair(x,x)}();console.log(nested(),nested(),chosen(1),chosen(2),written,paired,log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015}: code

```
var log=[],written;function load(){return log.push(`load`),5}function pair(a,b){return[a,b]}function nested(){return load()+1}function chosen(w){var u;switch(w){case 1:u=1;break;
//! a kept comment
default:u=2}return u}try{written=function(){const x=load();return()=>x++}()()}catch(error){written=error.name}var paired=(x=>pair(x,x))(load());console.log(nested(),nested(),chosen(1),chosen(2),written,paired,log.join());
```

## prints {"mode":"minify","compress":{"conditionals":false},"mangle":false}: code

```
var log=[],written;function load(){return log.push("load"),5}function pair(a,b){return[a,b]}function nested(){return load()+1}function chosen(w){var u;switch(w){case 1:u=1;break;
//! a kept comment
default:u=2}return u}try{written=function(){const x=load();return()=>x++}()()}catch(error){written=error.name}var paired=function(){var x=load();return pair(x,x)}();console.log(nested(),nested(),chosen(1),chosen(2),written,paired,log.join());
```

## prints {"mode":"minify","compress":{"arrows":false},"mangle":false,"ecma":2015}: code

```
var log=[],written;function load(){return log.push(`load`),5}function pair(a,b){return[a,b]}function nested(){return load()+1}function chosen(w){var u;switch(w){case 1:u=1;break;
//! a kept comment
default:u=2}return u}try{written=function(){const x=load();return()=>x++}()()}catch(error){written=error.name}var paired=function(){var x=load();return pair(x,x)}();console.log(nested(),nested(),chosen(1),chosen(2),written,paired,log.join());
```
