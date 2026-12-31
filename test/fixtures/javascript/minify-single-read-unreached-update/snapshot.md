## tokenizes: tokens

```
comment[0,74|2,74|0,2]// comment[75,147|77,147|75,77]// name[148,149] =[149,150] function[150,158] ([158,159] )[159,160] {[160,161] }[161,162] function[163,171] name[172,177] ([177,178] )[178,179] {[179,180] if[180,182] ([182,183] name[183,184] )[184,185] {[185,186] for[186,189] ([189,190] ;[190,191] ;[191,192] name[192,193] ++/--[193,195] )[195,196] ([196,197] name[197,198] in[199,201] name[202,203] ?[203,204] name[204,205] :[205,206] string[206,208|207,207]="" )[208,209] }[209,210] for[210,213] ([213,214] name[214,215] =[215,216] num[216,217] ;[217,218] ;[218,219] name[219,220] ++/--[220,222] )[222,223] ([223,224] ([224,225] [[225,226] ][226,227] )[227,228] )[228,229] }[229,230] function[230,238] name[239,245] ([245,246] )[246,247] {[247,248] try[248,251] {[251,252] for[252,255] ([255,256] ;[256,257] ;[257,258] name[258,259] ++/--[259,261] )[261,262] ([262,263] name[263,268] ([268,269] [[269,270] ][270,271] ,[271,272] )[272,273] )[273,274] }[274,275] catch[275,280] {[280,281] }[281,282] }[282,283] function[283,291] name[292,293] ([293,294] )[294,295] {[295,296] }[296,297] ([297,298] ([298,299] )[299,300] =>[300,302] {[302,303] name[303,304] ([304,305] {[305,306] num[306,307] :[307,308] ([308,309] ([309,310] )[310,311] =>[311,313] {[313,314] try[314,317] {[317,318] try[318,321] {[321,322] name[322,328] ([328,329] `[329,330] template[330,330] `[330,331] )[331,332] ;[332,333] ([333,334] num[334,335] )[335,336] }[336,337] finally[337,344] {[344,345] ([345,346] num[346,347] ?[347,348] name[348,349] :[349,350] string[350,352|351,351]="" )[352,353] ([353,354] name[354,355] ,[355,356] )[356,357] }[357,358] {[358,359] return[359,365] ([365,366] ([366,367] name[367,368] )[368,369] ?.[369,371] ([371,372] )[372,373] )[373,374] ?.[374,376] ([376,377] )[377,378] }[378,379] {[379,380] var[380,383] name[384,390] =[390,391] num[391,392] ;[392,393] while[393,398] ([398,399] ([399,400] regexp[400,404|401,403]=/\// .[404,405] name[405,406] ([406,407] string[407,409|408,408]="" )[409,410] )[410,411] &[411,412] ++/--[412,414] name[414,420] )[420,421] {[421,422] }[422,423] }[423,424] }[424,425] catch[425,430] ([430,431] name[431,432] )[432,433] {[433,434] }[434,435] try[435,438] {[438,439] switch[439,445] ([445,446] comment[446,451|448,449|446,448]/* name[451,452] )[452,453] {[453,454] case[454,458] num[459,460] :[460,461] ([461,462] [[462,463] ([463,464] class[464,469] {[469,470] name[470,471] ([471,472] )[472,473] {[473,474] if[474,476] ([476,477] name[477,478] )[478,479] name[479,480] }[480,481] name[481,482] ([482,483] )[483,484] {[484,485] if[485,487] ([487,488] name[488,489] )[489,490] [[490,491] string[491,493|492,492]="" ][493,494] }[494,495] num[495,496] ([496,497] )[497,498] {[498,499] }[499,500] }[500,501] )[501,502] ][502,503] )[503,504] }[504,505] for[505,508] ([508,509] name[509,510] in[511,513] {[513,514] name[514,515] ([515,516] )[516,517] {[517,518] if[518,520] ([520,521] name[521,522] =[522,523] num[523,524] )[524,525] ([525,526] ([526,527] {[527,528] }[528,529] =[529,530] {[530,531] }[531,532] )[532,533] </>/<=/>=[533,534] name[534,535] ?[535,536] string[536,538|537,537]="" :[538,539] [[539,540] ][540,541] )[541,542] ([542,543] )[543,544] }[544,545] }[545,546] )[546,547] {[547,548] ([548,549] name[549,550] =[550,551] string[551,553|552,552]="" )[553,554] }[554,555] }[555,556] catch[556,561] ([561,562] name[562,563] )[563,564] {[564,565] name[565,571] ([571,572] ([572,573] name[573,574] )[574,575] )[575,576] }[576,577] }[577,578] )[578,579] }[579,580] )[580,581] function[582,590] name[591,592] ([592,593] )[593,594] {[594,595] [[595,596] ][596,597] ([597,598] )[598,599] }[599,600] ([600,601] ([601,602] )[602,603] =>[603,605] {[605,606] name[606,607] =[607,608] ([608,609] )[609,610] =>[610,612] {[612,613] for[613,616] ([616,617] name[617,618] in[619,621] name[622,623] )[623,624] {[624,625] if[625,627] ([627,628] ([628,629] name[629,630] )[630,631] )[631,632] {[632,633] ([633,634] name[634,635] ,[635,636] {[636,637] }[637,638] )[638,639] }[639,640] }[640,641] }[641,642] }[642,643] )[643,644] }[644,645] )[645,646] end=646
```

## parses: tree

```
Program[0,646] sourceType="module"
  body[0]: ExpressionStatement[148,162]
    expression: AssignmentExpression[148,162] operator="="
      left: Identifier[148,149] name="g"
      right: FunctionExpression[150,162]
        body: BlockStatement[160,162]
  body[1]: FunctionDeclaration[163,230]
    id: Identifier[172,177] name="_show"
    body: BlockStatement[179,230]
      body[0]: IfStatement[180,210]
        test: Identifier[183,184] name="r"
        consequent: BlockStatement[185,210]
          body: ForStatement[186,209]
            update: UpdateExpression[192,195] operator="++"
              argument: Identifier[192,193] name="i"
            body: ExpressionStatement[196,209]
              expression: ConditionalExpression[197,208]
                test: BinaryExpression[197,203] operator="in"
                  left: Identifier[197,198] name="i"
                  right: Identifier[202,203] name="v"
                consequent: Identifier[204,205] name="_"
                alternate: Literal[206,208] raw="\"\""
      body[1]: ForStatement[210,229]
        init: AssignmentExpression[214,217] operator="="
          left: Identifier[214,215] name="j"
          right: Literal[216,217] value=0 raw="0"
        update: UpdateExpression[219,222] operator="++"
          argument: Identifier[219,220] name="j"
        body: ExpressionStatement[223,229]
          expression: ArrayExpression[225,227]
  body[2]: FunctionDeclaration[230,283]
    id: Identifier[239,245] name="_print"
    body: BlockStatement[247,283]
      body: TryStatement[248,282]
        block: BlockStatement[251,275]
          body: ForStatement[252,274]
            update: UpdateExpression[258,261] operator="++"
              argument: Identifier[258,259] name="i"
            body: ExpressionStatement[262,274]
              expression: CallExpression[263,273]
                callee: Identifier[263,268] name="_show"
                arguments: ArrayExpression[269,271]
        handler: CatchClause[275,282]
          body: BlockStatement[280,282]
  body[3]: FunctionDeclaration[283,297]
    id: Identifier[292,293] name="_"
    body: BlockStatement[295,297]
  body[4]: ExpressionStatement[297,646]
    expression: ArrowFunctionExpression[298,645]
      body: BlockStatement[302,645]
        body[0]: ExpressionStatement[303,581]
          expression: CallExpression[303,581]
            callee: Identifier[303,304] name="_"
            arguments: ObjectExpression[305,580]
              properties: Property[306,579] kind="init"
                key: Literal[306,307] value=0 raw="0"
                value: ArrowFunctionExpression[309,578]
                  body: BlockStatement[313,578]
                    body[0]: TryStatement[314,435]
                      block: BlockStatement[317,425]
                        body[0]: TryStatement[318,358]
                          block: BlockStatement[321,337]
                            body[0]: ExpressionStatement[322,333]
                              expression: CallExpression[322,332]
                                callee: Identifier[322,328] name="_print"
                                arguments: TemplateLiteral[329,331]
                                  quasis: TemplateElement[330,330] value={"raw":"","cooked":""} tail
                            body[1]: ExpressionStatement[333,336]
                              expression: Literal[334,335] value=6 raw="6"
                          finalizer: BlockStatement[344,358]
                            body: ExpressionStatement[345,357]
                              expression: CallExpression[345,357]
                                callee: ConditionalExpression[346,352]
                                  test: Literal[346,347] value=0 raw="0"
                                  consequent: Identifier[348,349] name="a"
                                  alternate: Literal[350,352] raw="\"\""
                                arguments: Identifier[354,355] name="a"
                        body[1]: BlockStatement[358,379]
                          body: ReturnStatement[359,378]
                            argument: ChainExpression[365,378]
                              expression: CallExpression[365,378] optional
                                callee: ChainExpression[366,373]
                                  expression: CallExpression[366,373] optional
                                    callee: Identifier[367,368] name="b"
                        body[2]: BlockStatement[379,424]
                          body[0]: VariableDeclaration[380,393] kind="var"
                            declarations: VariableDeclarator[384,392]
                              id: Identifier[384,390] name="brake2"
                              init: Literal[391,392] value=5 raw="5"
                          body[1]: WhileStatement[393,423]
                            test: BinaryExpression[399,420] operator="&"
                              left: CallExpression[400,410]
                                callee: MemberExpression[400,406]
                                  object: Literal[400,404] raw="/\\//"
                                  property: Identifier[405,406] name="t"
                                arguments: Literal[407,409] raw="\"\""
                              right: UpdateExpression[412,420] prefix operator="--"
                                argument: Identifier[414,420] name="brake2"
                            body: BlockStatement[421,423]
                      handler: CatchClause[425,435]
                        param: Identifier[431,432] name="e"
                        body: BlockStatement[433,435]
                    body[1]: TryStatement[435,577]
                      block: BlockStatement[438,556]
                        body[0]: SwitchStatement[439,505]
                          discriminant: Identifier[451,452] name="b"
                          cases: SwitchCase[454,504]
                            test: Literal[459,460] value=2 raw="2"
                            consequent: ExpressionStatement[461,504]
                              expression: ArrayExpression[462,503]
                                elements: ClassExpression[464,501]
                                  body: ClassBody[469,501]
                                    body[0]: MethodDefinition[470,481] kind="method"
                                      key: Identifier[470,471] name="r"
                                      value: FunctionExpression[471,481]
                                        body: BlockStatement[473,481]
                                          body: IfStatement[474,480]
                                            test: Identifier[477,478] name="_"
                                            consequent: ExpressionStatement[479,480]
                                              expression: Identifier[479,480] name="r"
                                    body[1]: MethodDefinition[481,495] kind="method"
                                      key: Identifier[481,482] name="a"
                                      value: FunctionExpression[482,495]
                                        body: BlockStatement[484,495]
                                          body: IfStatement[485,494]
                                            test: Identifier[488,489] name="_"
                                            consequent: ExpressionStatement[490,494]
                                              expression: ArrayExpression[490,494]
                                                elements: Literal[491,493] raw="\"\""
                                    body[2]: MethodDefinition[495,500] kind="method"
                                      key: Literal[495,496] value=8 raw="8"
                                      value: FunctionExpression[496,500]
                                        body: BlockStatement[498,500]
                        body[1]: ForInStatement[505,555]
                          left: Identifier[509,510] name="o"
                          right: ObjectExpression[513,546]
                            properties: Property[514,545] method kind="init"
                              key: Identifier[514,515] name="c"
                              value: FunctionExpression[515,545]
                                body: BlockStatement[517,545]
                                  body: IfStatement[518,544]
                                    test: AssignmentExpression[521,524] operator="="
                                      left: Identifier[521,522] name="_"
                                      right: Literal[523,524] value=0 raw="0"
                                    consequent: ExpressionStatement[525,544]
                                      expression: CallExpression[525,544]
                                        callee: ConditionalExpression[526,541]
                                          test: BinaryExpression[526,535] operator=">"
                                            left: AssignmentExpression[527,532] operator="="
                                              left: ObjectPattern[527,529]
                                              right: ObjectExpression[530,532]
                                            right: Identifier[534,535] name="_"
                                          consequent: Literal[536,538] raw="\"\""
                                          alternate: ArrayExpression[539,541]
                          body: BlockStatement[547,555]
                            body: ExpressionStatement[548,554]
                              expression: AssignmentExpression[549,553] operator="="
                                left: Identifier[549,550] name="t"
                                right: Literal[551,553] raw="\"\""
                      handler: CatchClause[556,577]
                        param: Identifier[562,563] name="e"
                        body: BlockStatement[564,577]
                          body: ExpressionStatement[565,576]
                            expression: CallExpression[565,576]
                              callee: Identifier[565,571] name="_print"
                              arguments: Identifier[573,574] name="e"
        body[1]: FunctionDeclaration[582,600]
          id: Identifier[591,592] name="_"
          body: BlockStatement[594,600]
            body: ExpressionStatement[595,599]
              expression: CallExpression[595,599]
                callee: ArrayExpression[595,597]
        body[2]: ExpressionStatement[600,644]
          expression: ArrowFunctionExpression[601,643]
            body: BlockStatement[605,643]
              body: ExpressionStatement[606,642]
                expression: AssignmentExpression[606,642] operator="="
                  left: Identifier[606,607] name="_"
                  right: ArrowFunctionExpression[608,642]
                    body: BlockStatement[612,642]
                      body: ForInStatement[613,641]
                        left: Identifier[617,618] name="y"
                        right: Identifier[622,623] name="n"
                        body: BlockStatement[624,641]
                          body: IfStatement[625,640]
                            test: Identifier[629,630] name="y"
                            consequent: BlockStatement[632,640]
                              body: ExpressionStatement[633,639]
                                expression: SequenceExpression[634,638]
                                  expressions[0]: Identifier[634,635] name="y"
                                  expressions[1]: ObjectExpression[636,638]
```

## prints {"mode":"beautify"}: code

```
g = function () {};
function _show() {
  if (r) {
    for (;;i++) i in v ? _ : "";
  }
  for (j = 0; ;j++) [];
}
function _print() {
  try {
    for (;;i++) _show([]);
  } catch {}
}
function _() {}
() => {
  _({
    0: () => {
      try {
        try {
          _print(``);
          6;
        } finally {
          (0 ? a : "")(a);
        }
        {
          return (b?.())?.();
        }
        {
          var brake2 = 5;
          while (/\//.t("") & --brake2) {}
        }
      } catch (e) {}
      try {
        switch (b) {
          case 2:
            [
              class {
                r() {
                  if (_) r;
                }
                a() {
                  if (_) [""];
                }
                8() {}
              }
            ];
        }
        for (
          o in {
            c() {
              if (_ = 0) (({} = {}) > _ ? "" : [])();
            },
          }
        ) {
          t = "";
        }
      } catch (e) {
        _print(e);
      }
    },
  });
  function _() {
    []();
  }
  () => {
    _ = () => {
      for (y in n) {
        if (y) {
          y, {};
        }
      }
    };
  };
};
```

## prints {"mode":"minify"}: code

```
g=function(){};function _show(){if(r){for(;;i++)i in v?_:""}for(j=0;;j++)[]}function _print(){try{for(;;i++)_show([])}catch{}}function _(){}()=>{_({0:()=>{try{try{_print(``);6}finally{(0?a:"")(a)}{return(b?.())?.()}{var brake2=5;while(/\//.t("")&--brake2){}}}catch(e){}try{switch(b){case 2:[class{r(){if(_)r}a(){if(_)[""]}8(){}}]}for(o in{c(){if(_=0)(({}={})>_?"":[])()}}){t=""}}catch(e){_print(e)}}});function _(){[]()}()=>{_=()=>{for(y in n){if(y){y,{}}}}}};
```

## prints {"mode":"minify","compress":{"dead_code":false,"side_effects":false},"mangle":false}: code

```
function _show(){if(r)for(;;i++)i in v?_:"";for(j=0;;j++)[]}function _print(){try{for(;;i++)_show([])}catch{}}function _(){}g=function(){},()=>{_({0:()=>{try{try{_print(""),6}finally{(0?a:"")(a)}return b?.()?.();var brake2=5;while(/\//.t("")&--brake2);}catch(e){}try{switch(b){case 2:[class{r(){if(_)r}a(){if(_)[""]}8(){}}]}for(o in{c(){if(_=0)(({}={})>_?"":[])()}})t=""}catch(e){_print(e)}}});function _(){[]()}()=>{_=()=>{for(y in n)if(y)y,{}}}};
```

## prints {"mode":"copy"}: code

```
// A literal never takes the place of a name an update writes in code that
// never runs: the update is no read, though no reached write counts it.
g=function(){}
function _show(){if(r){for(;;i++)(i in v?_:"")}for(j=0;;j++)(([]))}function _print(){try{for(;;i++)(_show([],))}catch{}}function _(){}(()=>{_({0:(()=>{try{try{_print(``);(6)}finally{(0?a:"")(a,)}{return((b)?.())?.()}{var brake2=5;while((/\//.t(""))&--brake2){}}}catch(e){}try{switch(/*i*/b){case 2:([(class{r(){if(_)r}a(){if(_)[""]}8(){}})])}for(o in{c(){if(_=0)(({}={})>_?"":[])()}}){(t="")}}catch(e){_print((e))}})})
function _(){[]()}(()=>{_=()=>{for(y in n){if((y)){(y,{})}}}})})
```
